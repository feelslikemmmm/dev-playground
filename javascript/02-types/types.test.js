import { test } from 'node:test';
import assert from 'node:assert/strict';

test('배열은 Array.isArray로 판별한다', () => {
  assert.equal(typeof [], 'object');
  assert.equal(Array.isArray([]), true);
});

test('typeof null은 object', () => {
  assert.equal(typeof null, 'object');
});
