# Map·Set·WeakMap

## Map vs 객체
- 키 타입 제한 없음
- `size`로 크기 확인
- 삽입 순서 보장, 잦은 추가·삭제에 유리

## WeakMap
키가 객체이고 약하게 참조돼서, 키 객체가 사라지면 엔트리도 GC된다. DOM 노드에 메타데이터를 붙일 때 유용.

## Set 메서드 (ES2025)
`union`, `intersection`, `difference`가 추가됐다.
