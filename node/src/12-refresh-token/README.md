# 리프레시 토큰

## 흐름
1. 로그인 → access token(응답 본문) + refresh token(HttpOnly 쿠키)
2. access token 만료 → `/auth/refresh` 호출
3. 새 access token 발급, refresh token은 교체

## 회전(rotation)
refresh token을 한 번만 쓰게 하면, 탈취된 토큰이 재사용될 때 감지할 수 있다.
