import { AppError } from "./AppError.js";

export class ConflictError extends AppError {
  constructor(message = "The resource already exists.", details?: unknown) {
    super(409, message, details);
  }
}
