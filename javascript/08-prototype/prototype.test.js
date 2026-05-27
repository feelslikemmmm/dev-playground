import { test } from 'node:test';
import assert from 'node:assert/strict';

test('Object.create로 만든 객체는 부모 메서드를 공유한다', () => {
  const parent = { hi() { return 'hi'; } };
  const c = Object.create(parent);
  assert.equal(c.hi(), 'hi');
  assert.equal(Object.hasOwn(c, 'hi'), false);
});
