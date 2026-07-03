import Link from 'next/link';
import type { ReactNode } from 'react';

// 하위 페이지 이동 시 레이아웃은 다시 마운트되지 않는다 (상태 유지)
export default function StudyLayout({ children }: { children: ReactNode }) {
  return (
    <div style={{ display: 'flex', gap: 24 }}>
      <nav>
        <Link href="/03-layout">개요</Link>
        <br />
        <Link href="/03-layout/settings">설정</Link>
      </nav>
      <section>{children}</section>
    </div>
  );
}
