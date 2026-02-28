import { useState } from 'react';

type Item = { id: number; text: string };

export default function KeyExample() {
  const [items, setItems] = useState<Item[]>([
    { id: 1, text: '첫 번째' },
    { id: 2, text: '두 번째' },
  ]);

  const prepend = () => setItems((prev) => [{ id: Date.now(), text: '새 항목' }, ...prev]);

  return (
    <div>
      <button onClick={prepend}>맨 앞에 추가</button>
      <h4>index를 key로 (입력값이 밀린다)</h4>
      {items.map((item, i) => (
        <div key={i}>
          {item.text} <input />
        </div>
      ))}
      <h4>id를 key로</h4>
      {items.map((item) => (
        <div key={item.id}>
          {item.text} <input />
        </div>
      ))}
    </div>
  );
}
