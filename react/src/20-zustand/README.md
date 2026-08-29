# Zustand 상태 관리

## Zustand를 고른 이유
Provider 없이 훅 하나로 쓰고, 보일러플레이트가 적다. Context처럼 전체 리렌더가 생기지 않는다.

## selector
`useCartStore((s) => s.items.length)`처럼 필요한 값만 구독하면 그 값이 바뀔 때만 리렌더된다.

## 서버 상태는 분리
API 데이터는 TanStack Query, 클라이언트 상태(장바구니 UI, 모달, 필터)는 Zustand로 역할을 나눈다.
