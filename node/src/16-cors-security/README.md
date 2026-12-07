# CORS와 보안 헤더

## CORS
브라우저가 다른 출처(origin)로 요청할 때, 서버가 허용 헤더를 내려줘야 응답을 읽을 수 있다. 서버끼리 요청엔 적용되지 않는다.

## preflight
`Content-Type: application/json`이나 커스텀 헤더가 있으면 브라우저가 먼저 OPTIONS 요청을 보낸다.
