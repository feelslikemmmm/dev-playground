# 쿠키 기반 인증 흐름

## 쿠키 기반 세션
토큰을 localStorage가 아니라 HttpOnly 쿠키에 둔다.

## 쿠키 옵션
- `httpOnly`: JS 접근 차단
- `secure`: HTTPS에서만 전송
- `sameSite`: 다른 사이트에서 오는 요청에 쿠키를 보낼지
- `domain`: 상위 도메인으로 지정하면 서브도메인끼리 공유 (SSO)

## 서버 컴포넌트에서 읽기
`(await cookies()).get('session')`으로 읽고 유저 정보를 가져온다.
