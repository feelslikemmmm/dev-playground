import cors from 'cors';
import helmet from 'helmet';
import type { Express } from 'express';

export function applySecurity(app: Express) {
  // 보안 헤더 (X-Content-Type-Options, HSTS 등)
  app.use(helmet());

  app.use(
    cors({
      origin: ['http://localhost:5173', 'https://www.example.com'],
      credentials: true, // 쿠키 포함 요청 허용 (origin을 * 로 둘 수 없다)
      methods: ['GET', 'POST', 'PATCH', 'DELETE'],
    }),
  );
}
