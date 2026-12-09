# useMemo·useCallback

## useMemo
계산 결과를 캐시. 비싼 계산이나, memo 자식에 넘길 객체·배열의 참조를 유지할 때.

## useCallback
함수 참조를 캐시. `useMemo(() => fn, deps)`와 같다. memo된 자식이나 effect 의존성에 함수를 넘길 때 의미가 있다.

## React Compiler
React 19와 함께 나온 React Compiler를 쓰면 이런 메모이제이션을 자동으로 넣어준다.
