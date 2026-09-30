import type { ReactNode } from 'react';

// @feed, @modal 슬롯이 같은 레이아웃에 동시에 렌더링된다
export default function Layout({ children, feed, modal }: { children: ReactNode; feed: ReactNode; modal: ReactNode }) {
  return (
    <div>
      {children}
      <aside>{feed}</aside>
      {modal}
    </div>
  );
}
