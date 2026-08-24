import { it, expect, beforeEach } from 'vitest';
import { selectTotal, useCartStore } from './cartStore';

beforeEach(() => useCartStore.getState().clear());

it('합계를 계산한다', () => {
  useCartStore.getState().add({ id: 1, name: 'a', price: 1000 });
  useCartStore.getState().add({ id: 1, name: 'a', price: 1000 });
  expect(selectTotal(useCartStore.getState())).toBe(2000);
});
