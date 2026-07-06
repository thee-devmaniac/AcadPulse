export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly isOperational: boolean;

  constructor(message: string, statusCode: number, code: string, isOperational = true) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.code = code;
    this.isOperational = isOperational;
    Error.captureStackTrace(this, this.constructor);
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = 'Authentication required') {
    super(message, 401, 'UNAUTHORIZED');
  }
}

export class ForbiddenError extends AppError {
  constructor(message = 'You do not have access to this resource') {
    super(message, 403, 'FORBIDDEN');
  }
}

export class NotFoundError extends AppError {
  constructor(resource: string) {
    super(`${resource} not found`, 404, 'NOT_FOUND');
  }
}

export class ValidationError extends AppError {
  public readonly fieldErrors?: Record<string, string[]>;

  constructor(message = 'Validation failed', fieldErrors?: Record<string, string[]>) {
    super(message, 422, 'VALIDATION_ERROR');
    if (fieldErrors) {
      this.fieldErrors = fieldErrors;
    }
  }
}

export class RateLimitError extends AppError {
  constructor(retryAfterSeconds: number) {
    super(`Too many requests. Retry after ${retryAfterSeconds}s`, 429, 'TOO_MANY_REQUESTS');
  }
}

export class UpstreamServiceError extends AppError {
  constructor(service: string, message?: string) {
    super(message ?? `${service} is currently unavailable`, 502, 'UPSTREAM_ERROR');
  }
}

export class InternalError extends AppError {
  constructor(message = 'An unexpected error occurred') {
    super(message, 500, 'INTERNAL_ERROR', false);
  }
}
