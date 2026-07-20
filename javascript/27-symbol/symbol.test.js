import { test } from 'node:test';
import assert from 'node:assert/strict';

test('Symbol.for는 같은 키면 같은 심볼', () => {
  assert.equal(Symbol.for('x'), Symbol.for('x'));
  assert.notEqual(Symbol('x'), Symbol('x'));
});
