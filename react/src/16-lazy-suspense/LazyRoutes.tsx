import { lazy, Suspense, useState } from 'react';

// 필요할 때 청크를 불러온다
const Chart = lazy(() => import('./HeavyChart'));

export default function LazyRoutes() {
  const [show, setShow] = useState(false);
  return (
    <div>
      <button onClick={() => setShow(true)}>차트 보기</button>
      {show && (
        <Suspense fallback={<p>차트 불러오는 중...</p>}>
          <Chart />
        </Suspense>
      )}
    </div>
  );
}
