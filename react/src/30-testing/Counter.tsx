import { useState } from 'react';

export function Counter({ max = 5 }: { max?: number }) {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p aria-live="polite">현재 {count}</p>
      <button onClick={() => setCount((c) => Math.min(max, c + 1))} disabled={count >= max}>
        증가
      </button>
      <button onClick={() => setCount(0)}>초기화</button>
    </div>
  );
}
