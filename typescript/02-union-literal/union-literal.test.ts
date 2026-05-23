import { it, expect } from 'vitest';

type Size = 'sm' | 'md';
const pad = (s: Size) => (s === 'sm' ? 4 : 8);

it('리터럴 유니온 분기', () => {
  expect(pad('sm')).toBe(4);
  expect(pad('md')).toBe(8);
});
