import express from 'express';

// 테스트에서 listen 없이 app만 가져다 쓸 수 있도록 분리
export function createApp() {
  const app = express();
  app.use(express.json());
  app.get('/health', (_req, res) => res.json({ ok: true }));
  return app;
}
