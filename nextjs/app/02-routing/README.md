# 파일 기반 라우팅과 동적 라우트

## 동적 세그먼트
`[slug]` 폴더 → `params.slug`. Next 15부터 `params`, `searchParams`는 Promise라서 await해야 한다.

## catch-all
`[...slug]`는 여러 단계 경로, `[[...slug]]`는 선택적 catch-all.

## 라우트 그룹
`(marketing)`처럼 괄호 폴더는 URL에 포함되지 않고 레이아웃만 나눌 때 쓴다.
