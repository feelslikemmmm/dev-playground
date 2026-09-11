# REST API CRUD

## REST 설계
- 자원은 명사, 복수형: `/todos`
- 행위는 HTTP 메서드: GET 조회, POST 생성, PATCH 일부 수정, PUT 전체 교체, DELETE 삭제

## 상태 코드
200 성공, 201 생성됨, 204 본문 없음, 400 잘못된 요청, 401 인증 필요, 403 권한 없음, 404 없음, 409 충돌

## 멱등성
GET, PUT, DELETE는 여러 번 호출해도 결과가 같아야 한다. POST는 아니다.
