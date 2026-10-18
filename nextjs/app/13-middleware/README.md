# middleware로 인증 리다이렉트

## middleware
요청이 라우트에 도달하기 전에 실행된다. 리다이렉트, 헤더 추가, A/B 테스트, 국가별 분기에 쓴다.

## 위치
프로젝트 루트(또는 src)에 `middleware.ts` 하나만 둘 수 있다. 여기선 공부용으로 폴더에 두고 루트에서 re-export했다.
