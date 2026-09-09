# Route Handler로 API 만들기

## Route Handler
`route.ts`에 HTTP 메서드 이름으로 함수를 export하면 API 엔드포인트가 된다.

## 언제 쓰나
웹훅 수신, 외부 API 프록시, 클라이언트에서 호출할 API. 폼 제출처럼 서버에서 데이터를 바꾸는 건 Server Actions가 더 간단하다.

## 같은 폴더 주의
같은 경로에 `page.tsx`와 `route.ts`를 같이 둘 수 없다.
