# useTransition·useDeferredValue

## 동시성 렌더링
업데이트에 우선순위를 줄 수 있다. 입력처럼 급한 업데이트가 무거운 렌더링에 막히지 않게 한다.

## useTransition
상태 변경을 감싸서 "급하지 않음"으로 표시. `isPending`으로 로딩 표시.

## useDeferredValue
값을 받아서 지연된 버전을 돌려준다. 상태를 직접 바꿀 수 없는 경우(props로 받은 값)에 쓴다.
