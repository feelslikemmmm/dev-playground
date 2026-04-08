# ReturnType·Parameters·Awaited

## 함수 기반 유틸리티
- `ReturnType<F>`, `Parameters<F>`
- `Awaited<T>`: Promise를 끝까지 벗긴다

## 유니온 필터
- `Extract<T, U>`: U에 할당 가능한 것만
- `Exclude<T, U>`: U에 할당 가능한 것 제외

## 활용
API 함수의 반환 타입을 그대로 컴포넌트 props에 쓰면 타입을 두 번 정의하지 않아도 된다.
