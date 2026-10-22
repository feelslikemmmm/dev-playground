# DOM 조작과 이벤트 위임

## DOM 조작 기본
`createElement` → 속성 설정 → `append`. 많은 요소를 추가할 땐 `DocumentFragment`로 한 번에.

## 이벤트 위임
항목마다 리스너를 달지 않고 부모에 하나만 달아 `event.target`으로 분기한다. 동적으로 추가되는 요소도 처리된다.

## textContent vs innerHTML
사용자 입력을 넣을 땐 `textContent`. `innerHTML`은 XSS 위험.
