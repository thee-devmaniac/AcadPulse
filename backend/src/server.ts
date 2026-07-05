import { createApp } from './app';
import { env } from '@config/env';
import { logger } from '@infrastructure/logger';

const app = createApp();

app.listen(env.PORT, () => {
  logger.info(`AcadPulse backend listening on port ${env.PORT}`);
});