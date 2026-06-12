# React.memo와 리렌더링

## 리렌더더가 일어나는 경우
1. 자신의 state 변경
2. 부모 리렌더 (props가 같아도!)
3. 구독한 Context 변경

## React.memo
props를 얕은 비교해서 같으면 리렌더를 건너뛴다. 객체·배열·함수 props는 참조가 유지돼야 효과가 있다.
