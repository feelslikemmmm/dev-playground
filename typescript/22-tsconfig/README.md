# tsconfig 주요 옵션 정리

## 꼭 켜는 옵션
- `strict`: 엄격 모드 묶음
- `noUncheckedIndexedAccess`: `arr[0]`을 `T | undefined`로 다룬다
- `isolatedModules`: Vite·esbuild처럼 파일 단위로 변환하는 도구와 호환

## moduleResolution
Vite, Next.js 같은 번들러 환경에선 `Bundler`.

## paths
`@/components/...` 같은 별칭. 번들러 설정(vite alias)도 같이 맞춰야 한다.
