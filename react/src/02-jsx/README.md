# JSX와 렌더링

## JSX는 React.createElement 호출
Babel/SWC가 JSX를 `jsx()` 함수 호출로 바꾼다. 그래서 하나의 루트 요소만 반환할 수 있다.

## HTML과 다른 점
`class` → `className`, `for` → `htmlFor`, 인라인 style은 객체, 이벤트는 camelCase.
