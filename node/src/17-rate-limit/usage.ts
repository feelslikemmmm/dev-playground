import express from 'express';
import { rateLimit } from './rate-limit.js';

const app = express();

// 로그인은 더 엄격하게
app.use('/auth/login', rateLimit({ windowMs: 60_000, max: 5 }));
app.use('/api', rateLimit({ windowMs: 60_000, max: 100 }));

export default app;
