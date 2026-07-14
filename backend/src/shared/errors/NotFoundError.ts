import { AppError } from "./AppError.js";

export class NotFoundError extends AppError {
  constructor(message = "The requested resource was not found.") {
    super(404, message);
  }
}
