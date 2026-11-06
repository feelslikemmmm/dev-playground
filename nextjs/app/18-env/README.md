# 환경 변수와 런타임

## NEXT_PUBLIC_
이 접두사가 있는 변수만 브라우저에서 쓸 수 있다. 빌드 시점에 값이 치환되므로 배포 후 바꾸려면 재빌드.

## 파일 우선순위
`.env.local` > `.env.development` / `.env.production` > `.env`. `.env.local`은 git에 올리지 않는다.
