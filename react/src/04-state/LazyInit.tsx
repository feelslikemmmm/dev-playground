import { useState } from 'react';

function readSaved() {
  console.log('localStorage 읽기'); // 지연 초기화를 안 하면 렌더마다 실행
  return JSON.parse(localStorage.getItem('draft') ?? '""') as string;
}

export default function LazyInit() {
  // 함수를 넘기면 첫 렌더에서만 실행된다
  const [draft, setDraft] = useState(readSaved);
  return <textarea value={draft} onChange={(e) => setDraft(e.target.value)} />;
}
