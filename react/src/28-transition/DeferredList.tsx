import { memo, useDeferredValue, useState } from 'react';

const SlowList = memo(function SlowList({ text }: { text: string }) {
  const items = Array.from({ length: 300 }, (_, i) => {
    const start = performance.now();
    while (performance.now() - start < 0.5) {} // 일부러 느리게
    return <li key={i}>{text} {i}</li>;
  });
  return <ul>{items}</ul>;
});

export default function DeferredList() {
  const [text, setText] = useState('');
  const deferred = useDeferredValue(text);
  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <SlowList text={deferred} />
    </div>
  );
}
