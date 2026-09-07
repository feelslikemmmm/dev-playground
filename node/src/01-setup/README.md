# Express + TS 서버 세팅

## 세팅
Express + TypeScript. 개발 중엔 `tsx watch`로 바로 실행하고고, 배포용으로는 `tsc`로 빌드한다.

## 왜 Express?
가장 단순해서 HTTP 서버 동작(요청 → 미들웨어 → 라우터 → 응답)을 이해하기 좋다. 구조가 커지면 NestJS도 볼 예정.
