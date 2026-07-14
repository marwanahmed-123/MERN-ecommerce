import { z } from "zod";
import { parsePhoneNumberFromString } from "libphonenumber-js";
import { CountryCode } from "../constants/country-code.js";

export const phoneSchema = z
  .object({
    country: z.nativeEnum(CountryCode),

    number: z.string().trim(),
  })
  .superRefine((phone, ctx) => {
    const parsed = parsePhoneNumberFromString(phone.number, phone.country);

    if (!parsed || !parsed.isValid()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["number"],
        message: "Invalid phone number.",
      });
    }
  });

export type PhoneDto = z.infer<typeof phoneSchema>;
