# 디바운스와 스로틀 직접 구현

## 차이
- 디바운스: 입력이 멈춘 뒤 한 번 (검색어 입력, 리사이즈 끝)
- 스로틀: 일정 간격마다 한 번 (스크롤, 마우스 이동)

## 주의
React 컴포넌트 안에서 매 렌더마다 `debounce()`를 새로 만들면 타이머가 초기화돼서 동작하지 않는다. `useMemo`나 `useRef`로 고정해야 한다.

## leading / trailing
lodash의 debounce는 시작 시점(leading)과 끝 시점(trailing) 실행을 옵션으로 고를 수 있다.
