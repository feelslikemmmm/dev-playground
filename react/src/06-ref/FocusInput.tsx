import { useEffect, useRef, useState } from 'react';

export default function FocusInput() {
  const inputRef = useRef<HTMLInputElement>(null);
  const renderCount = useRef(0);
  const [text, setText] = useState('');

  // ref 값 변경은 리렌더를 일으키지 않는다
  renderCount.current += 1;

  useEffect(() => {
    inputRef.current?.focus(); // 마운트 후 자동 포커스
  }, []);

  return (
    <div>
      <input ref={inputRef} value={text} onChange={(e) => setText(e.target.value)} />
      <p>렌더 횟수: {renderCount.current}</p>
    </div>
  );
}
