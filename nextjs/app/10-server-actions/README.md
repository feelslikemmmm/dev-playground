# Server Actions 폼 처리

## Server Actions
`'use server'` 함수를 폼 `action`에 넘기면 API를 따로 만들지 않고 서버 함수를 호출할 수 있다.

## 보안
Server Action은 공개 엔드포인트처럼 호출될 수 있다. 입력 검증과 권한 확인을 액션 안에서 꼭 해야 한다.
