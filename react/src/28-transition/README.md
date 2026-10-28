# useTransition·useDeferredValue

## 동시성 렌더링
업데이트에 우선순위를 줄 수 있다. 입력처럼 급한 업데이트가 무거운 렌더링에 막히지 않게 한다.

## useTransition
상태 변경을 감싸서 "급하지 않음"으로 표시. `isPending`으로 로딩 표시.
