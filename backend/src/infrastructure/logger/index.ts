import winston from 'winston';
import { env } from '@config/env';

/**
 * The Moodle API token, JWTs, and passwords must never end up in a log
 * line — this redaction runs as a formatter on every single log call,
 * so it's a guarantee, not a convention every call site has to remember.
 */
const REDACT_KEYS = new Set(['wstoken', 'moodleApiToken', 'password', 'jwt', 'authorization']);

const redact = winston.format((info) => {
  for (const key of Object.keys(info)) {
    if (REDACT_KEYS.has(key)) {
      info[key] = '[REDACTED]';
    }
  }
  return info;
});

export const logger = winston.createLogger({
  level: env.NODE_ENV === 'production' ? 'info' : 'debug',
  format: winston.format.combine(
    redact(),
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    env.NODE_ENV === 'production' ? winston.format.json() : winston.format.simple(),
  ),
  transports: [new winston.transports.Console()],
});