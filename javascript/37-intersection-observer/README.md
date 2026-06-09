# IntersectionObserver 무한 스크롤

## scroll 이벤트 대신 쓰는 이유
scroll 이벤트는 매우 자주 발생하고 `getBoundingClientRect` 같은 레이아웃 계산을 유발한다. IntersectionObserver는 브라우저가 비동기로 교차 여부만 알려준다.

## 옵션
- `root`: 기준 요소 (기본은 뷰포트)
- `rootMargin`: 기준 영역 확장
- `threshold`: 몇 % 보일 때 콜백할지

## 정리
더 이상 불러올 데이터가 없으면 `observer.disconnect()`.
