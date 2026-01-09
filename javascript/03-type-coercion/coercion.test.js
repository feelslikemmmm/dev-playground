import { test } from 'node:test';
import assert from 'node:assert/strict';

test('??는 0을 유지한다', () => {
  const v = 0;
  assert.equal(v ?? 10, 0);
  assert.equal(v || 10, 10);
});
