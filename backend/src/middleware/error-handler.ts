import type { ErrorRequestHandler } from "express";
import { AppError, InternalServerError } from "../shared/errors/index.js";

export const errorHandler: ErrorRequestHandler = (error, _req, res, next) => {
  if (res.headersSent) {
    next(error);
    return;
  }

  const appError =
    error instanceof AppError ? error : new InternalServerError();

  if (!(error instanceof AppError)) {
    console.error(error);
  }

  res.status(appError.statusCode).json({
    message: appError.message,
    ...(appError.details === undefined ? {} : { errors: appError.details }),
  });
};
