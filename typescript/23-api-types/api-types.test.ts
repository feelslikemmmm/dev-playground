import { it, expect } from 'vitest';
import { Ok, Err } from './result-helpers';

it('Result 헬퍼', () => {
  expect(Ok(1)).toEqual({ ok: true, value: 1 });
  expect(Err('x').ok).toBe(false);
});
