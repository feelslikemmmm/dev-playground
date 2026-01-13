# map·filter·reduce 활용

## 원본 배열
`map`, `filter`, `reduce`는 원본을 바꾸지 않는다. `sort`, `reverse`, `splice`는 원본을 바꾼다 (ES2023부터 `toSorted`, `toReversed` 있음).

## reduce 초기값
초기값을 생략하면 첫 요소가 초기값이 된다. 빈 배열이면 에러가 나니 항상 초기값을 주는 습관.
