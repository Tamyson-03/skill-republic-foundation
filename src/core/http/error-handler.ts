import type { ErrorRequestHandler } from 'express';
import { ZodError } from 'zod';
import { AppError } from './errors';
import { logger } from '../logging/logger';
import { env } from '../../config/env';

export const errorHandler: ErrorRequestHandler = (err, req, res, _next) => {
  const status = err instanceof AppError ? err.statusCode : err instanceof ZodError ? 400 : 500;
  const code = err instanceof AppError ? err.code : err instanceof ZodError ? 'VALIDATION_ERROR' : 'INTERNAL_ERROR';
  const message = status === 500 && env.NODE_ENV === 'production' ? 'An unexpected error occurred' : err.message;
  logger.error('Request failed', { requestId: res.locals.requestId, method: req.method, path: req.path, status, error: err });
  res.status(status).json({ error: { code, message, ...(err instanceof ZodError ? { details: err.flatten() } : {}), requestId: res.locals.requestId } });
};
