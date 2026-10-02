# Metadata API로 SEO

## Metadata API
`metadata` 객체나 `generateMetadata` 함수를 export하면 `<head>` 태그가 생성된다.

## OG 태그
카카오톡·슬랙 공유 미리보기는 `openGraph`로. 이미지는 `opengraph-image.tsx`로 동적 생성도 가능.

## title 템플릿
루트 레이아웃에서 `title: { template: '%s | 사이트명', default: '사이트명' }`.
