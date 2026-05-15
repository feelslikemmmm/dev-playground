import { memo, useState } from 'react';

// props가 바뀌지 않으면 리렌더를 건너뛴다
const ExpensiveList = memo(function ExpensiveList({ items }: { items: string[] }) {
  console.log('ExpensiveList 렌더');
  return (
    <ul>
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
});

const ITEMS = ['react', 'memo', 'study'];

export default function MemoExample() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <button onClick={() => setCount((c) => c + 1)}>count {count}</button>
      {/* ITEMS는 컴포넌트 밖 상수라 참조가 유지된다 → 리렌더 X */}
      <ExpensiveList items={ITEMS} />
      {/* 렌더마다 새 배열 → memo가 무의미 */}
      <ExpensiveList items={['new', 'array']} />
    </div>
  );
}
