# useRef와 DOM 접근

## useRef 두 가지 용도
1. DOM 요소 접근 (포커스, 스크롤, 크기 측정)
2. 렌더와 무관하게 유지할 값 (타이머 id, 이전 값)

## state와 차이
`ref.current`를 바꿔도 리렌더되지 않는다. 화면에 보여야 하는 값은 state.

## React 19
함수 컴포넌트도 `ref`를 일반 prop으로 받을 수 있게 돼서 `forwardRef`가 필요 없어졌다.
