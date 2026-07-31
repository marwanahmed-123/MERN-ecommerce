import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import User from "./modules/users/user.model.js";
import { Role } from "./shared/constants/roles.js";
import { UserStatus } from "./shared/constants/user-status.js";

const SUPER_ADMIN_EMAIL = "admin@rigforge.com";
const SUPER_ADMIN_PASSWORD = "SuperAdmin@1";

async function seedSuperAdmin() {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    console.error("MONGO_URI is not set");
    process.exit(1);
  }

  await mongoose.connect(mongoUri);
  console.log("Connected to MongoDB");

  const passwordHash = await bcrypt.hash(
    SUPER_ADMIN_PASSWORD,
    Number(process.env.BCRYPT_SALT_ROUNDS) || 12,
  );

  await User.findOneAndUpdate(
    { email: SUPER_ADMIN_EMAIL.toLowerCase() },
    {
      firstName: "Super",
      lastName: "Admin",
      email: SUPER_ADMIN_EMAIL.toLowerCase(),
      passwordHash,
      role: Role.SUPER_ADMIN,
      status: UserStatus.ACTIVE,
      isEmailVerified: true,
    },
    { upsert: true, new: true },
  );

  console.log(`Super admin created: ${SUPER_ADMIN_EMAIL}`);
  await mongoose.disconnect();
}

seedSuperAdmin().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
