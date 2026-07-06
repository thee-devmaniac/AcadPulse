import type { Request, Response, NextFunction } from 'express';
import { AppError } from '@shared/errors/app-error';
import { errorResponse } from '@shared/utils/response';
import { logger } from '@infrastructure/logger';

// Express identifies this as error-handling middleware specifically
// because it has 4 parameters — dropping any one of them (even the
// unused `_next`) breaks that detection silently.
export function errorHandler(err: unknown, req: Request, res: Response, _next: NextFunction): void {
  if (err instanceof AppError) {
    if (!err.isOperational) {
      logger.error('Non-operational error', {
        error: err.message,
        stack: err.stack,
        path: req.path,
      });
    } else {
      logger.warn('Operational error', { error: err.message, code: err.code, path: req.path });
    }

    errorResponse(
      res,
      err.statusCode,
      err.code,
      err.message,
      err instanceof Error && 'fieldErrors' in err
        ? (err as { fieldErrors?: Record<string, string[]> }).fieldErrors
        : undefined,
    );
    return;
  }

  // Anything that isn't an AppError is, by definition, unexpected —
  // log the full detail internally, but never leak stack traces or
  // raw error messages to the client.
  logger.error('Unhandled error', { error: err, path: req.path });
  errorResponse(res, 500, 'INTERNAL_ERROR', 'An unexpected error occurred');
}
