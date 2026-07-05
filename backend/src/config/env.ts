import { z } from 'zod';

/**
 * Single source of truth for every environment variable AcadPulse's
 * backend depends on. Imported once, at process start — if anything
 * here is missing or malformed, the process exits immediately with a
 * clear message, rather than failing three requests later inside a
 * Moodle call or a JWT signing operation.
 */
const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),

  // App
  PORT: z.coerce.number().int().positive().default(4000),
  FRONTEND_ORIGIN: z.string().url(), // needed for CORS in app.ts

  // Database (Milestone 2)
  DATABASE_URL: z.string().url(),

  // Auth (Milestone 3)
  JWT_SECRET: z.string().min(32, 'JWT_SECRET must be at least 32 characters'),
  JWT_EXPIRY_HOURS: z.coerce.number().int().positive().default(8),

  // Moodle integration (Milestone 4)
  MOODLE_BASE_URL: z.string().url(),
  MOODLE_API_TOKEN: z.string().min(1),

  // Cache (Milestone 8)
  CACHE_TTL_HOURS: z.coerce.number().int().positive().default(6),

  // Alerts (Milestone 9)
  ALERT_ESCALATION_THRESHOLD: z.coerce.number().int().positive().default(15),
});

export type Env = z.infer<typeof envSchema>;

function loadEnv(): Env {
  const parsed = envSchema.safeParse(process.env);

  if (!parsed.success) {
    console.error('FATAL: invalid environment configuration.');
    console.error(parsed.error.flatten().fieldErrors);
    process.exit(1);
  }

  return parsed.data;
}

export const env = loadEnv();