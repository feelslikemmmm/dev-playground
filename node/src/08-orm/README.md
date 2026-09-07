# Prisma 모델과 마이그레이션

## Prisma
스키마 파일에서 DB 테이블과 타입이 같이 만들어진다. 쿼리 결과가 타입으로 바로 잡혀서 프론트 개발자에게 편하다.

## 마이그레이션
`npx prisma migrate dev --name init`으로 스키마 변경 이력을 SQL 파일로 남긴다.
