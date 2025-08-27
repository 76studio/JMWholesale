/**
 * Error handling middleware
 */
import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { fromZodError } from 'zod-validation-error';

// Base error class for API errors
export class ApiError extends Error {
  statusCode: number;
  type: string;
  traceId?: string;

  constructor(message: string, statusCode = 500, type = 'server_error') {
    super(message);
    this.statusCode = statusCode;
    this.type = type;
    this.name = this.constructor.name;
    
    // Generate a trace ID for tracking errors
    this.traceId = generateTraceId();
  }
}

// Not found error
export class NotFoundError extends ApiError {
  constructor(message = 'Resource not found') {
    super(message, 404, 'not_found');
  }
}

// Unauthorized error
export class UnauthorizedError extends ApiError {
  constructor(message = 'Unauthorized') {
    super(message, 401, 'unauthorized');
  }
}

// Forbidden error
export class ForbiddenError extends ApiError {
  constructor(message = 'Forbidden') {
    super(message, 403, 'forbidden');
  }
}

// Bad request error
export class BadRequestError extends ApiError {
  constructor(message = 'Bad request') {
    super(message, 400, 'bad_request');
  }
}

// Validation error
export class ValidationError extends ApiError {
  errors: Record<string, string[]>;

  constructor(message = 'Validation failed', errors: Record<string, string[]> = {}) {
    super(message, 422, 'validation_error');
    this.errors = errors;
  }
}

// Generate a trace ID for error tracking
function generateTraceId(): string {
  return `trace-${Date.now()}-${Math.random().toString(36).substring(2, 15)}`;
}

// Error handler middleware
export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) {
  console.error('Error:', err);

  // Handle Zod validation errors
  if (err instanceof ZodError) {
    const validationError = fromZodError(err);
    const formattedErrors: Record<string, string[]> = {};
    
    err.errors.forEach((error) => {
      const path = error.path.join('.');
      if (!formattedErrors[path]) {
        formattedErrors[path] = [];
      }
      formattedErrors[path].push(error.message);
    });

    return res.status(422).json({
      type: 'validation_error',
      title: 'Validation Error',
      status: 422,
      trace_id: generateTraceId(),
      detail: validationError.message,
      errors: formattedErrors,
    });
  }

  // Handle API errors
  if (err instanceof ApiError) {
    const response = {
      type: err.type,
      title: err.name.replace(/Error$/, ''),
      status: err.statusCode,
      trace_id: err.traceId,
      detail: err.message,
    };

    // Add validation errors if present
    if (err instanceof ValidationError && Object.keys(err.errors).length > 0) {
      Object.assign(response, { errors: err.errors });
    }

    return res.status(err.statusCode).json(response);
  }

  // Handle unknown errors
  const traceId = generateTraceId();
  res.status(500).json({
    type: 'server_error',
    title: 'Internal Server Error',
    status: 500,
    trace_id: traceId,
    detail: process.env.NODE_ENV === 'production' 
      ? 'An unexpected error occurred' 
      : err.message || 'Unknown error',
  });
}

// Not found middleware
export function notFoundHandler(req: Request, res: Response) {
  throw new NotFoundError(`Cannot ${req.method} ${req.path}`);
}

