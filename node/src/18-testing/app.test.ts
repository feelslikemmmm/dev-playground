import request from 'supertest';
import { describe, it, expect } from 'vitest';
import { createApp } from '../01-setup/app.js';

describe('GET /health', () => {
  it('200과 ok: true를 반환한다', async () => {
    const res = await request(createApp()).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ ok: true });
  });
});
