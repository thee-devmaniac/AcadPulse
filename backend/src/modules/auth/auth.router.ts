import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { authController } from './auth.controller';
import { validateBody } from '@shared/middleware/validate';
import { signInSchema } from './auth.validation';

const signInLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: { code: 'TOO_MANY_REQUESTS', message: 'Too many sign-in attempts. Try again later.' },
  },
});

export const authRouter = Router();

authRouter.post('/signin', signInLimiter, validateBody(signInSchema), authController.signIn);
