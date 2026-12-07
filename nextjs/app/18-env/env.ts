import { z } from 'zod';

// 환경 변수를 시작할 때 검증
const schema = z.object({
  NEXT_PUBLIC_API_URL: z.string().url(),
  API_SECRET: z.string().min(1),
});

export const env = schema.parse({
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  API_SECRET: process.env.API_SECRET,
});
