import { createContext, useContext, useState, type ReactNode } from 'react';

// 값과 setter를 다른 Context로 나누면 setter만 쓰는 컴포넌트는 리렌더되지 않는다
const CountValue = createContext(0);
const CountSetter = createContext<(fn: (n: number) => number) => void>(() => {});

export function CountProvider({ children }: { children: ReactNode }) {
  const [count, setCount] = useState(0);
  return (
    <CountSetter.Provider value={setCount}>
      <CountValue.Provider value={count}>{children}</CountValue.Provider>
    </CountSetter.Provider>
  );
}

export const useCount = () => useContext(CountValue);
export const useSetCount = () => useContext(CountSetter);
