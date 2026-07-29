import type { NextFunction, Request, Response } from 'express';

// 요청 시간 측정 미들웨어
export function timing(req: Request, res: Response, next: NextFunction) {
  const start = performance.now();
  res.on('finish', () => {
    console.log(`${req.method} ${req.originalUrl} ${res.statusCode} - ${(performance.now() - start).toFixed(1)}ms`);
  });
  next();
}

// 에러 클래스
export class AppError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

// 에러 핸들러: 인자가 4개여야 에러 미들웨어로 인식된다
export function errorHandler(err: Error, _req: Request, res: Response, _next: NextFunction) {
  const status = err instanceof AppError ? err.status : 500;
  res.status(status).json({ message: status === 500 ? '서버 오류' : err.message });
}
