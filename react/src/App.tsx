import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <main style={{ padding: 24 }}>
      <h1>react study</h1>
      <button onClick={() => setCount((c) => c + 1)}>count: {count}</button>
    </main>
  );
}
