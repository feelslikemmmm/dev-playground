import { test } from 'node:test';
import assert from 'node:assert/strict';

test('error-first 콜백 관례', (t, done) => {
  const fn = (cb) => setTimeout(() => cb(null, 1), 0);
  fn((err, v) => {
    assert.equal(err, null);
    assert.equal(v, 1);
    done();
  });
});
