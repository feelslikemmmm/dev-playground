import { PrismaClient } from '@prisma/client';

// 개발 중 핫 리로드로 클라이언트가 여러 개 생기지 않게
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient({ log: ['warn', 'error'] });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
