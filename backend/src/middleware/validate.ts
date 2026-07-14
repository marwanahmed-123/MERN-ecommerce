import type { NextFunction, Request, Response } from "express";
import type { z } from "zod";
import { ValidationError } from "../shared/errors/index.js";

export function validate<TSchema extends z.ZodType>(schema: TSchema) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      next(new ValidationError(
        result.error.issues.map(({ path, message }) => ({
          field: path.join("."),
          message,
        })),
      ));
      return;
    }

    req.body = result.data;
    next();
  };
}

export default validate;
