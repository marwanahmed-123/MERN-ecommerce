import { AppError } from "./AppError.js";

export class ValidationError extends AppError {
  constructor(details: unknown, message = "Validation failed.") {
    super(422, message, details);
  }
}
