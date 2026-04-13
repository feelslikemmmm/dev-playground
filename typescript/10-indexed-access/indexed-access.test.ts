import { it, expect } from 'vitest';

const list = [{ id: 1 }];
type Item = (typeof list)[number];

it('배열 요소 타입', () => {
  const i: Item = { id: 2 };
  expect(i.id).toBe(2);
});
