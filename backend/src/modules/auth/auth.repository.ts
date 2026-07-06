import { prisma } from '@database/client';

export const authRepository = {
  findLecturerByEmail(email: string) {
    return prisma.lecturer.findUnique({ where: { email } });
  },
};
