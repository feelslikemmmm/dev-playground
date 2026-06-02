import { test, mock } from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from './observer.js';

test('구독 해제 후에는 호출되지 않는다', () => {
  const bus = new EventEmitter();
  const fn = mock.fn();
  const off = bus.on('x', fn);
  bus.emit('x');
  off();
  bus.emit('x');
  assert.equal(fn.mock.callCount(), 1);
});
