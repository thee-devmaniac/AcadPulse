import jwt from 'jsonwebtoken';
import { env } from '@config/env';
import { UnauthorizedError } from '@shared/errors/app-error';
import type { LecturerJwtPayload } from '@modules/auth/auth.types';

export function signToken(payload: LecturerJwtPayload): string {
  return jwt.sign(payload, env.JWT_SECRET, {
    algorithm: 'HS256',
    expiresIn: `${env.JWT_EXPIRY_HOURS}h`,
  });
}

export function verifyToken(token: string): LecturerJwtPayload {
  try {
    return jwt.verify(token, env.JWT_SECRET, { algorithms: ['HS256'] }) as LecturerJwtPayload;
  } catch {
    // Deliberately generic — don't distinguish "expired" from "malformed"
    // from "tampered" in the response. All three should look identical
    // to the client; the difference only matters in your own logs.
    throw new UnauthorizedError('Invalid or expired token');
  }
}
