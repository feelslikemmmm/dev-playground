# Context API

## Context
props를 거치지 않고 하위 트리 전체에 값을 전달한다. 테마, 로그인 유저, 언어 설정처럼 자주 안 바뀌는 전역 값에 적합.

## 리렌더 주의
Provider의 value가 바뀌면 그 Context를 쓰는 모든 컴포넌트가 리렌더된다. 자주 바뀌는 값은 Context를 쪼개거나 상태 관리 라이브러리로.

## null 기본값 + 커스텀 훅
Provider 누락을 런타임 에러로 빨리 발견할 수 있다.
