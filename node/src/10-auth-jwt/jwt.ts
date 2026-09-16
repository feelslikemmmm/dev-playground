import jwt from 'jsonwebtoken';
import type { NextFunction, Request, Response } from 'express';

const SECRET = process.env.JWT_SECRET ?? 'dev-secret';

type Payload = { userId: number };

export function signAccessToken(userId: number) {
  return jwt.sign({ userId } satisfies Payload, SECRET, { expiresIn: '15m' });
}

// Authorization: Bearer <token>
export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ message: '로그인이 필요합니다' });

  try {
    const payload = jwt.verify(token, SECRET) as Payload;
    res.locals.userId = payload.userId;
    next();
  } catch {
    res.status(401).json({ message: '토큰이 만료되었거나 유효하지 않습니다' });
  }
}
