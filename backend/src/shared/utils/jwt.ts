import jwt from "jsonwebtoken";
import { env } from "../../config/env.js";
import { Role } from "../constants/roles.js";
import { UnauthorizedError } from "../errors/index.js";

export interface JwtPayload {
  userId: string;
  role: Role;
}

export function generateAccessToken(payload: JwtPayload): string {
  return jwt.sign(payload, env.JWT_ACCESS_SECRET, {
    expiresIn: env.JWT_ACCESS_EXPIRES_IN,
    issuer: "ecommerce-api",
    audience: "ecommerce-client",
  });
}

export function generateRefreshToken(payload: JwtPayload): string {
  return jwt.sign(payload, env.JWT_REFRESH_SECRET, {
    expiresIn: env.JWT_REFRESH_EXPIRES_IN,
  });
}

export function verifyAccessToken(token: string): JwtPayload {
  try {
    const payload = jwt.verify(token, env.JWT_ACCESS_SECRET, {
      issuer: "ecommerce-api",
      audience: "ecommerce-client",
    });

    if (typeof payload === "string" || !isJwtPayload(payload)) {
      throw new UnauthorizedError("Invalid or expired access token.");
    }

    return payload;
  } catch (error) {
    if (error instanceof UnauthorizedError) {
      throw error;
    }

    throw new UnauthorizedError("Invalid or expired access token.");
  }
}

export function verifyRefreshToken(token: string): JwtPayload {
  try {
    const payload = jwt.verify(token, env.JWT_REFRESH_SECRET);

    if (typeof payload === "string" || !isJwtPayload(payload)) {
      throw new UnauthorizedError("Invalid or expired refresh token.");
    }

    return payload;
  } catch (error) {
    if (error instanceof UnauthorizedError) {
      throw error;
    }

    throw new UnauthorizedError("Invalid or expired refresh token.");
  }
}

function isJwtPayload(payload: object): payload is JwtPayload {
  const candidate = payload as Partial<JwtPayload>;

  return (
    typeof candidate.userId === "string" &&
    Object.values(Role).includes(candidate.role as Role)
  );
}
