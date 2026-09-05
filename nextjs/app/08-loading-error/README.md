# loading·error·not-found

## 특수 파일
- `loading.tsx`: 자동으로 Suspense fallback이 된다
- `error.tsx`: 자동으로 ErrorBoundary가 된다 (반드시 클라이언트 컴포넌트)
- `not-found.tsx`: `notFound()` 호출 시

## reset
`error.tsx`가 받는 `reset()`으로 다시 렌더링을 시도할 수 있다.
