# Promise 체이닝과 에러 처리

## 상태
pending → fulfilled 또는 rejected. 한 번 settled되면 바뀌지 않는다.

## 체이닝 규칙
`then`에서 값을 반환하면 다음 `then`으로, Promise를 반환하면 그 결과를 기다렸다가 넘긴다.

## 흔한 실수
`then` 안에서 Promise를 `return`하지 않으면 체인이 끊겨서 에러가 `catch`로 안 간다.
