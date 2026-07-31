import { beforeAll, afterAll } from "vitest";
import {
  startInMemoryDatabase,
  stopInMemoryDatabase,
} from "./helpers/database.js";

process.env.PORT = "0";
process.env.NODE_ENV = "test";
process.env.MONGO_URI = "mongodb://placeholder-will-be-overridden";
process.env.CLOUDINARY_CLOUD_NAME = "test-cloud";
process.env.CLOUDINARY_API_KEY = "test-key";
process.env.CLOUDINARY_API_SECRET = "test-secret";
process.env.BCRYPT_SALT_ROUNDS = "4";
process.env.JWT_ACCESS_SECRET = "a".repeat(32);
process.env.JWT_REFRESH_SECRET = "b".repeat(32);
process.env.JWT_ACCESS_EXPIRES_IN = "15m";
process.env.JWT_REFRESH_EXPIRES_IN = "7d";

beforeAll(async () => {
  await startInMemoryDatabase();
});

afterAll(async () => {
  await stopInMemoryDatabase();
});
