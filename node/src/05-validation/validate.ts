import type { NextFunction, Request, Response } from 'express';
import { z, type ZodSchema } from 'zod';

// 요청 body를 스키마로 검증하는 미들웨어
export const validateBody =
  (schema: ZodSchema) => (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ message: '입력값을 확인하세요', errors: result.error.flatten().fieldErrors });
    }
    req.body = result.data;
    next();
  };

export const CreateUserSchema = z.object({
  email: z.string().email(),
  nickname: z.string().min(2).max(12),
  password: z.string().min(8),
});
