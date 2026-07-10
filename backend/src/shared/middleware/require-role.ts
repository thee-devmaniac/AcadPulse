import type { Request, Response, NextFunction } from 'express';
import { ForbiddenError } from '@shared/errors/app-error';

export function requireRole(...allowedRoles: Array<'LECTURER' | 'ADMIN'>) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      next(new ForbiddenError());
      return;
    }
    next();
  };
}
