import { useDeferredValue, useMemo, useState, useTransition } from 'react';

const words = Array.from({ length: 20000 }, (_, i) => `keyword-${i}`);

export default function SearchTransition() {
  const [input, setInput] = useState('');
  const [query, setQuery] = useState('');
  const [isPending, startTransition] = useTransition();

  const onChange = (v: string) => {
    setInput(v); // 긴급: 입력창은 바로 반영
    startTransition(() => setQuery(v)); // 비긴급: 목록 필터링은 나중에
  };

  const list = useMemo(() => words.filter((w) => w.includes(query)).slice(0, 200), [query]);

  return (
    <div>
      <input value={input} onChange={(e) => onChange(e.target.value)} />
      {isPending && <span>필터링 중...</span>}
      <ul style={{ opacity: isPending ? 0.5 : 1 }}>{list.map((w) => <li key={w}>{w}</li>)}</ul>
    </div>
  );
}
