import { createHash } from "node:crypto";
function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}
export function hashRefreshToken(refreshToken: string): string {
  return hashToken(refreshToken);
}
export function compareRefreshToken(
  refreshToken: string,
  refreshTokenHash: string,
): boolean {
  return hashToken(refreshToken) === refreshTokenHash;
}
