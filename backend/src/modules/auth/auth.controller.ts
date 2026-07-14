import type { NextFunction, Request, Response } from "express";
import { UnauthorizedError } from "../../shared/errors/index.js";
import {
  clearRefreshTokenCookie,
  REFRESH_TOKEN_COOKIE,
  setRefreshTokenCookie,
} from "../../shared/utils/cookies.js";
import { verifyAccessToken } from "../../shared/utils/jwt.js";
import type { LoginDto } from "./validators/login.validator.js";
import type { RegisterDto } from "./validators/register.validator.js";
import * as authService from "./services/auth.service.js";

function getSessionMetadata(req: Request): authService.SessionMetadata {
  const deviceName = req.get("x-device-name");

  return {
    userAgent: req.get("user-agent") ?? "unknown",
    ipAddress: req.ip || req.socket.remoteAddress || "unknown",
    ...(deviceName === undefined ? {} : { deviceName }),
  };
}

function getCookie(req: Request, name: string): string | undefined {
  const cookieHeader = req.headers.cookie;

  if (!cookieHeader) {
    return undefined;
  }

  for (const cookie of cookieHeader.split(";")) {
    const separatorIndex = cookie.indexOf("=");

    if (separatorIndex === -1) {
      continue;
    }

    const cookieName = cookie.slice(0, separatorIndex).trim();
    if (cookieName === name) {
      return cookie.slice(separatorIndex + 1).trim();
    }
  }

  return undefined;
}

function getRefreshToken(req: Request): string {
  const refreshToken = getCookie(req, REFRESH_TOKEN_COOKIE);

  if (!refreshToken) {
    throw new UnauthorizedError("Refresh token is required.");
  }

  return refreshToken;
}

function getAccessToken(req: Request): string {
  const authorization = req.get("authorization");
  const match = authorization?.match(/^Bearer\s+(.+)$/i);

  if (!match?.[1]) {
    throw new UnauthorizedError("Access token is required.");
  }

  return match[1];
}

export async function register(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { user, accessToken, refreshToken } = await authService.register(
      req.body as RegisterDto,
      getSessionMetadata(req),
    );

    setRefreshTokenCookie(res, refreshToken);
    res.status(201).json({ user, accessToken });
  } catch (error) {
    next(error);
  }
}

export async function login(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { user, accessToken, refreshToken } = await authService.login(
      req.body as LoginDto,
      getSessionMetadata(req),
    );

    setRefreshTokenCookie(res, refreshToken);
    res.status(200).json({ user, accessToken });
  } catch (error) {
    next(error);
  }
}

export async function refresh(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { user, accessToken, refreshToken } = await authService.refresh(
      getRefreshToken(req),
      getSessionMetadata(req),
    );

    setRefreshTokenCookie(res, refreshToken);
    res.status(200).json({ user, accessToken });
  } catch (error) {
    next(error);
  }
}

export async function logout(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    await authService.logout(getRefreshToken(req));
    clearRefreshTokenCookie(res);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

export async function logoutAllDevices(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const accessToken = getAccessToken(req);
    const { userId } = verifyAccessToken(accessToken);

    await authService.logoutAllDevices(userId);
    clearRefreshTokenCookie(res);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

const authController = {
  register,
  login,
  refresh,
  logout,
  logoutAllDevices,
};

export default authController;
