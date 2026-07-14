import { AppError } from "./AppError.js";

export class InternalServerError extends AppError {
  constructor(message = "Internal server error.") {
    super(500, message);
  }
}
