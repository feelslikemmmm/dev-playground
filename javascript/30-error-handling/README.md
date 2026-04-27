# 커스텀 에러 클래스

## 커스텀 에러를 만드는 이유
`instanceof`로 에러 종류를 구분해서 처리 방식을 다르게 할 수 있다.

## cause
ES2022부터 `new Error('메시지', { cause: originalError })`로 원인 에러를 연결할 수 있다.
