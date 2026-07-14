import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().default(3001),

  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),

  MONGO_URI: z.string(),

  CLOUDINARY_CLOUD_NAME: z.string(),
  CLOUDINARY_API_KEY: z.string(),
  CLOUDINARY_API_SECRET: z.string(),

  BCRYPT_SALT_ROUNDS: z.coerce.number().default(12),

  JWT_ACCESS_SECRET: z.string().min(32),
  JWT_REFRESH_SECRET: z.string().min(32),

  JWT_ACCESS_EXPIRES_IN: z.enum(["15m", "30m", "1h", "7d"]),

  JWT_REFRESH_EXPIRES_IN: z.enum(["7d", "30d"]),
});

export const env = envSchema.parse(process.env);
