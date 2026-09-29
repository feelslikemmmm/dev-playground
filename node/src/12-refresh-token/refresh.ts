import { randomUUID } from 'node:crypto';
import { Router } from 'express';
import { signAccessToken } from '../10-auth-jwt/jwt.js';

// 실제로는 DB/Redis에 저장
const refreshStore = new Map<string, { userId: number; expiresAt: number }>();

export function issueRefreshToken(userId: number) {
  const token = randomUUID();
  refreshStore.set(token, { userId, expiresAt: Date.now() + 14 * 24 * 60 * 60 * 1000 });
  return token;
}

export const refreshRouter = Router();

refreshRouter.post('/refresh', (req, res) => {
  const token = req.cookies?.refreshToken as string | undefined;
  const saved = token && refreshStore.get(token);
  if (!saved || saved.expiresAt < Date.now()) return res.status(401).json({ message: '다시 로그인하세요' });

  // 회전(rotation): 쓴 refresh token은 폐기하고 새로 발급
  refreshStore.delete(token);
  const next = issueRefreshToken(saved.userId);
  res.cookie('refreshToken', next, { httpOnly: true, secure: true, sameSite: 'strict', path: '/auth' });
  res.json({ accessToken: signAccessToken(saved.userId) });
});
