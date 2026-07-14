import { z } from "zod";

import {
  firstNameSchema,
  lastNameSchema,
  emailSchema,
  passwordSchema,
  phoneSchema,
} from "../../../shared/validations/index.js";

export const registerSchema = z
  .object({
    firstName: firstNameSchema,

    lastName: lastNameSchema,

    email: emailSchema,

    password: passwordSchema,

    phone: phoneSchema.optional(),
  })
  .strict();

export type RegisterDto = z.infer<typeof registerSchema>;
