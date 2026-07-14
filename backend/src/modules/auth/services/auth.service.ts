import { randomUUID } from "node:crypto";
import type { HydratedDocument } from "mongoose";
import { env } from "../../../config/env.js";
import { UserStatus } from "../../../shared/constants/user-status.js";
import {
  ConflictError,
  ForbiddenError,
  UnauthorizedError,
} from "../../../shared/errors/index.js";
import ms from "ms";
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "../../../shared/utils/jwt.js";
import {
  compareRefreshToken,
  hashRefreshToken,
} from "../../../shared/utils/refresh-token.js";
import {
  comparePassword,
  hashPassword,
} from "../../../shared/utils/password.js";
import type { IUser } from "../../users/user.model.js";
import * as userService from "../../users/user.service.js";
import type { LoginDto } from "../validators/login.validator.js";
import type { RegisterDto } from "../validators/register.validator.js";
import * as refreshSessionService from "./refresh-session.service.js";

export interface SessionMetadata {
  userAgent: string;
  ipAddress: string;
  deviceName?: string;
}

type PublicUser = Omit<IUser, "passwordHash" | "resetPasswordTokenHash"> & {
  _id: unknown;
  createdAt?: Date;
  updatedAt?: Date;
};

function getRefreshTokenExpiry(): Date {
  return new Date(Date.now() + ms(env.JWT_REFRESH_EXPIRES_IN));
}

function toPublicUser(user: HydratedDocument<IUser>): PublicUser {
  const object = user.toObject();
  const {
    passwordHash: _passwordHash,
    resetPasswordTokenHash: _resetTokenHash,
    ...publicUser
  } = object;

  return publicUser as PublicUser;
}

async function createTokensAndSession(
  user: HydratedDocument<IUser>,
  metadata: SessionMetadata,
) {
  const payload = { userId: user._id.toString(), role: user.role };
  const accessToken = generateAccessToken(payload);
  const refreshPayload: typeof payload & { sessionId: string } = {
    ...payload,
    sessionId: randomUUID(),
  };
  const refreshToken = generateRefreshToken(refreshPayload);

  await refreshSessionService.create({
    userId: user._id,
    refreshTokenHash: hashRefreshToken(refreshToken),
    sessionId: refreshPayload.sessionId,
    userAgent: metadata.userAgent ?? "unknown",
    ipAddress: metadata.ipAddress ?? "unknown",
    ...(metadata.deviceName === undefined
      ? {}
      : { deviceName: metadata.deviceName }),
    expiresAt: getRefreshTokenExpiry(),
  });

  return { accessToken, refreshToken };
}

function assertActiveUser(user: HydratedDocument<IUser>) {
  if (user.status !== UserStatus.ACTIVE) {
    throw new ForbiddenError("This account is not active.");
  }
}

function getSessionId(payload: object): string {
  const sessionId = (payload as { sessionId?: unknown }).sessionId;

  if (typeof sessionId !== "string" || sessionId.length === 0) {
    throw new UnauthorizedError("Invalid or expired refresh token.");
  }

  return sessionId;
}

export async function register(data: RegisterDto, metadata: SessionMetadata) {
  const existingUser = await userService.findByEmail(data.email);

  if (existingUser) {
    throw new ConflictError("An account with this email already exists.");
  }

  const passwordHash = await hashPassword(data.password);
  const user = await userService.createUser({
    firstName: data.firstName,
    lastName: data.lastName,
    email: data.email,
    passwordHash,
    ...(data.phone === undefined ? {} : { phone: data.phone }),
  });
  const tokens = await createTokensAndSession(user, metadata);

  return { user: toPublicUser(user), ...tokens };
}

export async function login(
  data: LoginDto,
  metadata: SessionMetadata = { userAgent: "unknown", ipAddress: "unknown" },
) {
  const user = await userService.findByEmail(data.email, true);

  if (!user || !(await comparePassword(data.password, user.passwordHash))) {
    throw new UnauthorizedError("Invalid email or password.");
  }

  assertActiveUser(user);
  await userService.updateLastLogin(user._id.toString());
  const tokens = await createTokensAndSession(user, metadata);

  return { user: toPublicUser(user), ...tokens };
}

export async function logout(refreshToken: string) {
  const payload = verifyRefreshToken(refreshToken);
  await refreshSessionService.deleteSessionById(getSessionId(payload));
}

export async function refresh(refreshToken: string, metadata: SessionMetadata) {
  const payload = verifyRefreshToken(refreshToken);
  const sessionId = getSessionId(payload);
  const session = await refreshSessionService.findBySessionId(sessionId);
  if (
    !session ||
    session.user.toString() !== payload.userId ||
    !compareRefreshToken(refreshToken, session.refreshTokenHash)
  ) {
    throw new UnauthorizedError("Invalid or expired refresh token.");
  }
  const user = await userService.findById(payload.userId);
  if (!user) {
    await refreshSessionService.deleteSessionById(sessionId);
    throw new UnauthorizedError("Invalid or expired refresh token.");
  }
  assertActiveUser(user);
  await refreshSessionService.deleteSessionById(sessionId);
  const tokens = await createTokensAndSession(user, metadata);
  return {
    ...tokens,
    user: toPublicUser(user),
  };
}

export async function logoutAllDevices(userId: string) {
  await refreshSessionService.deleteAllForUser(userId);
}

const authService = {
  register,
  login,
  logout,
  refresh,
  logoutAllDevices,
};

export default authService;
