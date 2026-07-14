import mongoose, { Schema } from "mongoose";
import { Role } from "../../shared/constants/roles.js";
import { UserStatus } from "../../shared/constants/user-status.js";
import type { IImage } from "../../shared/types/image.js";
import { imageSchema } from "../../shared/schemas/image.schema.js";
import type { IPhone } from "../../shared/types/phone.js";
import { phoneSchema } from "../../shared/schemas/phone.schema.js";

export interface IUser {
  firstName: string;
  lastName: string;
  email: string;
  passwordHash: string;
  phone?: IPhone;
  avatar?: IImage;
  role: Role;
  status: UserStatus;
  isEmailVerified: boolean;
  lastLoginAt?: Date;
  resetPasswordTokenHash?: string;
  resetPasswordExpires?: Date;
}

const userSchema = new Schema<IUser>(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    passwordHash: {
      type: String,
      required: true,
      select: false,
    },
    phone: {
      type: phoneSchema,
      default: null,
    },
    avatar: { type: imageSchema, default: null },
    role: {
      type: String,
      enum: Object.values(Role),
      default: Role.USER,
      required: true,
    },
    status: {
      type: String,
      enum: Object.values(UserStatus),
      default: UserStatus.ACTIVE,
      required: true,
    },
    isEmailVerified: { type: Boolean, default: false, required: true },
    lastLoginAt: { type: Date },
    resetPasswordTokenHash: { type: String },
    resetPasswordExpires: { type: Date },
  },
  {
    timestamps: true,
  },
);

const User = mongoose.model<IUser>("User", userSchema);

export default User;
