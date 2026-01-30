import type { ErrorCode, ErrorResponse } from '../types/index.js';
import { ErrorCodes } from '../types/index.js';

// Custom API error class
export class ApiError extends Error {
  public readonly code: ErrorCode;
  public readonly statusCode: number;
  public readonly details?: unknown;

  constructor(code: ErrorCode, message: string, statusCode: number, details?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.statusCode = statusCode;
    this.details = details;
  }

  toJSON(): ErrorResponse {
    const response: ErrorResponse = {
      error: {
        code: this.code,
        message: this.message,
      },
    };
    if (this.details) {
      response.error.details = this.details;
    }
    return response;
  }
}

// Factory functions for common errors
export const Errors = {
  productNotFound: (productId: number) =>
    new ApiError(
      ErrorCodes.PRODUCT_NOT_FOUND,
      `Product with ID ${productId} not found`,
      404
    ),

  productUnavailable: (productId: number) =>
    new ApiError(
      ErrorCodes.PRODUCT_UNAVAILABLE,
      `Product with ID ${productId} is not available for purchase`,
      400
    ),

  invalidRequest: (message: string, details?: unknown) =>
    new ApiError(ErrorCodes.INVALID_REQUEST, message, 400, details),

  wooCommerceError: (message: string, details?: unknown) =>
    new ApiError(
      ErrorCodes.WOOCOMMERCE_ERROR,
      `WooCommerce API error: ${message}`,
      502,
      details
    ),

  internalError: (message = 'An unexpected error occurred') =>
    new ApiError(ErrorCodes.INTERNAL_ERROR, message, 500),
};
