# SSG와 ISR

## 렌더링 방식
- SSG: 빌드 시 HTML 생성
- ISR: SSG + 일정 시간마다 재생성
- SSR: 요청마다 생성

## generateStaticParams
빌드 때 미리 만들 경로 목록. 목록에 없는 경로는 첫 요청 때 만들어진다 (`dynamicParams = true`가 기본).
