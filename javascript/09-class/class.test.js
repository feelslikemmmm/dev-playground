import { test } from 'node:test';
import assert from 'node:assert/strict';

class Box {
  #v = 1;
  get value() { return this.#v; }
}

test('private 필드는 getter로만 읽을 수 있다', () => {
  const b = new Box();
  assert.equal(b.value, 1);
  assert.equal(b['#v'], undefined);
});
