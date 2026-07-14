import type { Request } from "express";
import type { SessionMetadata } from "../../modules/auth/services/auth.service.js";

export function getSessionMetadata(req: Request): SessionMetadata {
  return {
    userAgent: req.get("user-agent") ?? "",
    ipAddress: req.ip ?? "",
  };
}
