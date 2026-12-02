# TanStack Query SSR hydration

## 왜 같이 쓰나
첫 화면은 서버에서 렌더링해 빠르게 보여주고, 이후 갱신·무한 스크롤·낙관적 업데이트는 TanStack Query로.

## 흐름
서버에서 `prefetchQuery` → `dehydrate`로 직렬화 → 클라이언트 `HydrationBoundary`가 캐시에 주입 → `useQuery`가 로딩 없이 바로 데이터 사용.
