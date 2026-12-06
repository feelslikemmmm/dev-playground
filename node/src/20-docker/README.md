# Docker로 실행 환경 구성

## 멀티 스테이지 빌드
빌드 도구와 devDependencies는 최종 이미지에 넣지 않아서 이미지가 작아진다.

## 레이어 캐시
`package.json`을 먼저 복사하고 `npm ci`를 하면, 소스만 바뀌었을 때 의존성 설치 단계를 캐시로 건너뛴다.

## USER node
root가 아닌 사용자로 실행해서 보안 위험을 줄인다.
