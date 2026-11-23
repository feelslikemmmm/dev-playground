import { render, screen, fireEvent } from '@testing-library/react';
import { it, expect } from 'vitest';
import SearchTransition from './SearchTransition';

it('입력값이 즉시 반영된다', () => {
  render(<SearchTransition />);
  const input = screen.getByRole('textbox');
  fireEvent.change(input, { target: { value: '19999' } });
  expect(input).toHaveValue('19999');
});
