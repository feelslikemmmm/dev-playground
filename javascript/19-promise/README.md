# Promise 체이닝과 에러 처리

## 상태
pending → fulfilled 또는 rejected. 한 번 settled되면 바뀌지 않는다.

## 체이닝 규칙
`then`에서 값을 반환하면 다음 `then`으로, Promise를 반환하면 그 결과를 기다렸다가 넘긴다.
