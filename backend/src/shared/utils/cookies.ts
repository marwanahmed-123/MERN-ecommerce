import type { CookieOptions, Response } from "express";
import { env } from "../../config/env.js";

export const REFRESH_TOKEN_COOKIE = "refreshToken";

function getRefreshTokenMaxAge(): number {
  const days = env.JWT_REFRESH_EXPIRES_IN === "7d" ? 7 : 30;

  return days * 24 * 60 * 60 * 1000;
}

function getRefreshTokenCookieOptions(): CookieOptions {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/api/v1/auth",
  };
}

/** Stores the refresh token in a JavaScript-inaccessible cookie. */
export function setRefreshTokenCookie(
  response: Response,
  refreshToken: string,
): void {
  response.cookie(REFRESH_TOKEN_COOKIE, refreshToken, {
    ...getRefreshTokenCookieOptions(),
    maxAge: getRefreshTokenMaxAge(),
  });
}

/** Removes the refresh-token cookie using the exact same scope it was set with. */
export function clearRefreshTokenCookie(response: Response): void {
  response.clearCookie(REFRESH_TOKEN_COOKIE, getRefreshTokenCookieOptions());
}
