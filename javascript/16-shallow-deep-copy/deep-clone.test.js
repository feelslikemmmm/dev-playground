import { test } from 'node:test';
import assert from 'node:assert/strict';
import { deepClone } from './deep-clone.js';

test('중첩 배열이 독립적으로 복사된다', () => {
  const src = { list: [1, [2]] };
  const copy = deepClone(src);
  copy.list[1].push(3);
  assert.deepEqual(src.list[1], [2]);
});
