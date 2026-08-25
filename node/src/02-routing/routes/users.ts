import { Router } from 'express';

export const userRouter = Router();

userRouter.get('/me', (_req, res) => {
  res.json({ id: 1, nickname: 'mone' });
});
