import type { Request, Response, NextFunction } from 'express';
import { verifyToken } from '@shared/utils/jwt';
import { UnauthorizedError } from '@shared/errors/app-error';

export function authenticate(req: Request, _res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith('Bearer ')) {
    next(new UnauthorizedError('Missing or malformed Authorization header'));
    return;
  }

  const token = authHeader.slice('Bearer '.length);

  try {
    req.user = verifyToken(token);
    next();
  } catch (err) {
    next(err);
  }
}
