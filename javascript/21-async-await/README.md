# async/await와 try/catch

## async 함수
항상 Promise를 반환한다. 내부에서 `throw`하면 rejected Promise가 된다.

## 에러 처리
`try/catch`로 동기 코드처럼 처리한다. 여러 요청 중 일부만 처리하려면 요청별로 감싼다.
