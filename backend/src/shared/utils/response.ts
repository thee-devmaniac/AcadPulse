import type { Response } from 'express';

interface SuccessBody<T> {
  success: true;
  data: T;
}

interface ErrorBody {
  success: false;
  error: {
    code: string;
    message: string;
    fieldErrors?: Record<string, string[]>;
  };
}

export function successResponse<T>(res: Response, data: T, statusCode = 200): Response {
  const body: SuccessBody<T> = { success: true, data };
  return res.status(statusCode).json(body);
}

export function errorResponse(
  res: Response,
  statusCode: number,
  code: string,
  message: string,
  fieldErrors?: Record<string, string[]>,
): Response {
  const body: ErrorBody = {
    success: false,
    error: fieldErrors ? { code, message, fieldErrors } : { code, message },
  };
  return res.status(statusCode).json(body);
}
