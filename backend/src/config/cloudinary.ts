import { v2 as cloudinary } from "cloudinary";
import { env } from "./env.js";
import { InternalServerError } from "../shared/errors/index.js";

const requireEnv = (value: string | undefined, name: string): string => {
  if (!value) {
    throw new InternalServerError(
      `Missing required environment variable: ${name}`,
    );
  }
  return value;
};

cloudinary.config({
  cloud_name: requireEnv(env.CLOUDINARY_CLOUD_NAME, "CLOUDINARY_CLOUD_NAME"),
  api_key: requireEnv(env.CLOUDINARY_API_KEY, "CLOUDINARY_API_KEY"),
  api_secret: requireEnv(env.CLOUDINARY_API_SECRET, "CLOUDINARY_API_SECRET"),
});

export default cloudinary;
