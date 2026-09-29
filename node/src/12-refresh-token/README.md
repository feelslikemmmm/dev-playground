# 리프레시 토큰

## 흐름
1. 로그인 → access token(응답 본문) + refresh token(HttpOnly 쿠키)
2. access token 만료 → `/auth/refresh` 호출
3. 새 access token 발급, refresh token은 교체
