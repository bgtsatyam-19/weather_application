// Centralized error handling utility

export class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    Error.captureStackTrace(this, this.constructor);
  }
}

// Async error wrapper for route handlers
export const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// Format error response
export const formatErrorResponse = (error) => {
  const statusCode = error.statusCode || 500;
  const message =
    error.message || 'An unexpected error occurred. Please try again later.';

  return {
    success: false,
    statusCode,
    message,
    ...(process.env.NODE_ENV === 'development' && {
      stack: error.stack,
    }),
  };
};
