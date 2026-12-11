import type { ErrorRequestHandler } from "express";

type AppError = Error & { statusCode?: number };

const globalErrorHandler: ErrorRequestHandler = (
  err: AppError,
  _req,
  res,
  next
) => {
  if (res.headersSent) {
    return next(err);
  }

  const statusCode = err.statusCode ?? 500;

  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal server error",
  });
};

export default globalErrorHandler;