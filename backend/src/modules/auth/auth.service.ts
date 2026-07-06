import bcrypt from 'bcrypt';
import { authRepository } from './auth.repository';
import { UnauthorizedError } from '@shared/errors/app-error';
import type { SignInInput, SignInResult, LecturerJwtPayload } from './auth.types';
import { signToken } from '@shared/utils/jwt';

const BCRYPT_ROUNDS = 12;
export const authService = {
  async signIn({ email, password }: SignInInput): Promise<SignInResult> {
    const lecturer = await authRepository.findLecturerByEmail(email);

    // Deliberately identical error for "no such email" and "wrong password".
    // Distinguishing them lets an attacker enumerate valid lecturer emails.
    if (!lecturer) {
      throw new UnauthorizedError('Invalid email or password');
    }

    const passwordMatches = await bcrypt.compare(password, lecturer.passwordHash);
    if (!passwordMatches) {
      throw new UnauthorizedError('Invalid email or password');
    }

    const payload: LecturerJwtPayload = {
      sub: lecturer.id,
      email: lecturer.email,
      role: lecturer.role,
    };

    const token = signToken(payload);

    return {
      token,
      lecturer: {
        id: lecturer.id,
        email: lecturer.email,
        fullName: lecturer.fullName,
        role: lecturer.role,
      },
    };
  },
};

export async function hashPassword(plainPassword: string): Promise<string> {
  return bcrypt.hash(plainPassword, BCRYPT_ROUNDS);
}
