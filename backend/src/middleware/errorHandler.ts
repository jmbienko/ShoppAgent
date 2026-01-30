import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../utils/errors.js';
import type { ErrorResponse } from '../types/index.js';
import { ErrorCodes } from '../types/index.js';

/**
 * Global error handling middleware
 * Converts all errors to consistent JSON error responses
 */
export function errorHandler(
  error: Error,
  _req: Request,
  res: Response<ErrorResponse>,
  _next: NextFunction
): void {
  // Log error for debugging (in production, use proper logging)
  console.error('[Error]', {
    name: error.name,
    message: error.message,
    stack: process.env.NODE_ENV === 'development' ? error.stack : undefined,
  });

  // Handle our custom API errors
  if (error instanceof ApiError) {
    res.status(error.statusCode).json(error.toJSON());
    return;
  }

  // Handle unexpected errors
  res.status(500).json({
    error: {
      code: ErrorCodes.INTERNAL_ERROR,
      message: process.env.NODE_ENV === 'development' 
        ? error.message 
        : 'An unexpected error occurred',
    },
  });
}

/**
 * 404 handler for undefined routes
 */
export function notFoundHandler(
  req: Request,
  res: Response<ErrorResponse>,
  _next: NextFunction
): void {
  res.status(404).json({
    error: {
      code: ErrorCodes.INVALID_REQUEST,
      message: `Route ${req.method} ${req.path} not found`,
    },
  });
}
