import type { Request, Response, NextFunction } from 'express';
import { authService } from './auth.service';
import { successResponse } from '@shared/utils/response';
import type { SignInBody } from './auth.validation';

export const authController = {
  async signIn(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { email, password } = req.body as SignInBody;
      const result = await authService.signIn({ email, password });
      successResponse(res, result);
    } catch (err) {
      next(err);
    }
  },
};
