import { test } from 'node:test';
import assert from 'node:assert/strict';

test('const 객체는 내부 값 변경이 가능하다', () => {
  const obj = { count: 0 };
  obj.count += 1;
  assert.equal(obj.count, 1);
});

test('TDZ 구간에서 접근하면 ReferenceError', () => {
  assert.throws(() => {
    // eslint-disable-next-line no-use-before-define
    value;
    let value = 1;
  }, ReferenceError);
});
