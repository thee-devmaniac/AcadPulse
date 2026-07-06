import { createApp } from './app';
import { env } from '@config/env';
import { logger } from '@infrastructure/logger';
import { connectDatabase, disconnectDatabase } from '@database/client';

async function main(): Promise<void> {
  await connectDatabase();

  const app = createApp();

  const server = app.listen(env.PORT, () => {
    logger.info(`AcadPulse backend listening on port ${env.PORT}`);
  });

  process.on('SIGINT', async () => {
    server.close();
    await disconnectDatabase();
    process.exit(0);
  });
}

main().catch((err) => {
  logger.error('Failed to start server', { error: err });
  process.exit(1);
});
