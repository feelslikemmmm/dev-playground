import { test } from 'node:test';
import assert from 'node:assert/strict';

test('then에서 반환한 값이 다음 then으로 전달된다', async () => {
  const v = await Promise.resolve(1).then((n) => n + 1).then((n) => n * 10);
  assert.equal(v, 20);
});
