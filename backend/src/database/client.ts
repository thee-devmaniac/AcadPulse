import { PrismaClient } from '@generated/prisma/client';
import { env } from '@config/env';
import { logger } from '@infrastructure/logger';

/**
 * A single, shared Prisma Client instance for the whole app.
 *
 * Why a singleton matters here specifically: Prisma Client manages its
 * own connection pool internally. Creating a new PrismaClient() per
 * request opens a new pool every time and never closes the old ones —
 * under `tsx watch`'s hot-reload in particular, this exhausts
 * Postgres's connection limit within minutes of active development,
 * not just under production load.
 */
export const prisma = new PrismaClient({
  log: env.NODE_ENV === 'development' ? ['query', 'warn', 'error'] : ['warn', 'error'],
});

export async function connectDatabase(): Promise<void> {
  await prisma.$connect();
  logger.info('Database connected');
}

export async function disconnectDatabase(): Promise<void> {
  await prisma.$disconnect();
  logger.info('Database disconnected');
}
