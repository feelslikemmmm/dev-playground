import { Suspense } from 'react';

async function Recommendations() {
  await new Promise((r) => setTimeout(r, 2000)); // 느린 API
  return <p>추천 상품 목록</p>;
}

async function Reviews() {
  await new Promise((r) => setTimeout(r, 1000));
  return <p>리뷰 목록</p>;
}

export default function Page() {
  return (
    <div>
      {/* 빠른 부분은 먼저 보내고 */}
      <h1>상품 상세</h1>
      {/* 느린 부분은 준비되는 대로 스트리밍 */}
      <Suspense fallback={<p>리뷰 불러오는 중...</p>}>
        <Reviews />
      </Suspense>
      <Suspense fallback={<p>추천 불러오는 중...</p>}>
        <Recommendations />
      </Suspense>
    </div>
  );
}
