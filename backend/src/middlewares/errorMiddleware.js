/**
 * Centralized error handler middleware
 * Handles all errors from the application
 */
export const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  // Prisma error: Record not found
  if (err.name === 'PrismaClientKnownRequestError' && err.code === 'P2025') {
    return res.status(404).json({
      success: false,
      message: 'Product not found'
    });
  }

  // Prisma error: Unique constraint violation
  if (err.name === 'PrismaClientKnownRequestError' && err.code === 'P2002') {
    return res.status(400).json({
      success: false,
      message: 'A product with this information already exists'
    });
  }

  // Prisma validation error
  if (err.name === 'PrismaClientValidationError') {
    return res.status(400).json({
      success: false,
      message: 'Invalid data provided'
    });
  }

  // Default error
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal server error';

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

/**
 * Not found handler middleware
 * Handles 404 errors for undefined routes
 */
export const notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`
  });
};

/**
 * Async handler wrapper
 * Wraps async route handlers to catch errors automatically
 */
export const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

/**
 * Custom error class for application errors
 */
export class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}