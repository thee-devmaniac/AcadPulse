import express, { type Express, type Request, type Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env } from '@config/env';
import { errorHandler } from '@shared/middleware/error-handler';

//router endpoints
import {authRouter} from "@modules/auth/auth.router";

export function createApp(): Express {
  const app = express();

  // Security headers — near-zero effort, real protection (sets things like
  // X-Content-Type-Options, X-Frame-Options, etc.)
  app.use(helmet());

  // Only the AcadPulse frontend origin may call this API. This is the
  // direct cost of running frontend/backend as separate services — the
  // browser will block requests from any other origin by default, and
  // this is where we explicitly allow ours through.
  app.use(
    cors({
      origin: env.FRONTEND_ORIGIN,
      credentials: true,
    }),
  );

  app.use(express.json());

  // Simple liveness check — useful once this runs inside Docker, so
  // Compose/orchestration can ask "is this container actually up?"
  app.get('/health', (_req: Request, res: Response) => {
    res.status(200).json({ status: 'ok', service: 'acadpulse-backend' });
  });

  // Module routers get mounted here as we build them, e.g.:
  app.use('/api/auth', authRouter);


  app.use(errorHandler);

  return app;
}