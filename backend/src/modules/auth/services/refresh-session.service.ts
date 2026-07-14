import mongoose from "mongoose";
import RefreshSession from "../models/refresh-session.model.js";

export interface CreateRefreshSessionInput {
  userId: mongoose.Types.ObjectId;
  refreshTokenHash: string;
  userAgent: string;
  ipAddress: string;
  deviceName?: string;
  expiresAt: Date;
  sessionId: string;
}

export async function create(data: CreateRefreshSessionInput) {
  return RefreshSession.create({
    sessionId: data.sessionId,
    user: new mongoose.Types.ObjectId(data.userId),
    refreshTokenHash: data.refreshTokenHash,
    userAgent: data.userAgent,
    ipAddress: data.ipAddress,
    ...(data.deviceName !== undefined ? { deviceName: data.deviceName } : {}),
    expiresAt: data.expiresAt,
  });
}

export async function findBySessionId(sessionId: string) {
  return RefreshSession.findOne({
    sessionId,
    expiresAt: {
      $gt: new Date(),
    },
  })
    .select("+refreshTokenHash")
    .exec();
}

export async function findByUser(userId: string) {
  return RefreshSession.find({
    user: userId,
  }).exec();
}

export async function updateLastUsed(sessionId: string) {
  return RefreshSession.findOneAndUpdate(
    {
      sessionId,
    },
    {
      $set: {
        lastUsedAt: new Date(),
      },
    },
    {
      new: true,
    },
  ).exec();
}

export async function deleteSessionById(sessionId: string) {
  return RefreshSession.findOneAndDelete({
    sessionId,
  }).exec();
}

export async function deleteAllForUser(userId: string) {
  return RefreshSession.deleteMany({
    user: userId,
  }).exec();
}

const refreshSessionService = {
  create,
  findBySessionId,
  findByUser,
  updateLastUsed,
  deleteSessionById,
  deleteAllForUser,
};

export default refreshSessionService;
