import request from 'supertest';
import express from 'express';
import { it, expect } from 'vitest';
import { rateLimit } from './rate-limit.js';

it('제한을 넘으면 429', async () => {
  const app = express();
  app.get('/', rateLimit({ windowMs: 1000, max: 2 }), (_req, res) => res.send('ok'));
  await request(app).get('/');
  await request(app).get('/');
  const res = await request(app).get('/');
  expect(res.status).toBe(429);
});
