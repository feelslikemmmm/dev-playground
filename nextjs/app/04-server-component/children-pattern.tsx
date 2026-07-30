// 클라이언트 컴포넌트 안에 서버 컴포넌트를 넣는 방법: children으로 넘기기
'use client';

import { useState, type ReactNode } from 'react';

export function Collapsible({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button onClick={() => setOpen((v) => !v)}>{open ? '접기' : '펼치기'}</button>
      {open && children /* children은 서버에서 렌더된 결과 */}
    </div>
  );
}
