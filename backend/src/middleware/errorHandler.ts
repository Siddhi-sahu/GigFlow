import { NextFunction, Request, RequestHandler, Response } from 'express';
import mongoose from 'mongoose';

export class ApiError extends Error {
  statusCode: number;

  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
  }
}

export const asyncHandler = <TReq extends Request>(
  fn: (req: TReq, res: Response, next: NextFunction) => Promise<void>
): RequestHandler => {
  return (req, res, next) => {
    Promise.resolve(fn(req as TReq, res, next)).catch(next);
  };
};

export const notFound: RequestHandler = (req, _res, next) => {
  next(new ApiError(404, `Route not found: ${req.originalUrl}`));
};

export const errorHandler = (
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  if (error instanceof ApiError) {
    res.status(error.statusCode).json({ success: false, message: error.message });
    return;
  }

  if (error instanceof mongoose.Error.ValidationError) {
    res.status(400).json({ success: false, message: error.message });
    return;
  }

  if (error instanceof mongoose.Error.CastError) {
    res.status(400).json({ success: false, message: 'Invalid resource id' });
    return;
  }

  if ((error as { code?: number }).code === 11000) {
    res.status(409).json({ success: false, message: 'Duplicate value already exists' });
    return;
  }

  const message =
    process.env.NODE_ENV === 'production' ? 'Internal server error' : error.message;

  res.status(500).json({ success: false, message });
};
