import type { IUser } from "./user.model.js";
import User from "./user.model.js";

export type CreateUserInput = Pick<
  IUser,
  "firstName" | "lastName" | "email" | "passwordHash"
> &
  Partial<Pick<IUser, "phone">>;

/** Finds a user by email, optionally including the normally-hidden password hash. */
function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export async function findByEmail(email: string, includePassword = false) {
  const query = User.findOne({ email: normalizeEmail(email) });

  if (includePassword) {
    query.select("+passwordHash");
  }

  return query.exec();
}

export async function findById(userId: string) {
  return User.findById(userId).exec();
}

export async function createUser(data: CreateUserInput) {
  return User.create({
    ...data,
    email: normalizeEmail(data.email),
  });
}

export async function updateLastLogin(userId: string) {
  return User.findByIdAndUpdate(
    userId,
    { $set: { lastLoginAt: new Date() } },
    { returnDocument: "after" },
  ).exec();
}

const userService = {
  findByEmail,
  findById,
  createUser,
  updateLastLogin,
};

export default userService;
