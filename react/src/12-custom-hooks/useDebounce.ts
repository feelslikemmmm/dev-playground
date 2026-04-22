import { useEffect, useState } from 'react';

// 입력이 멈춘 뒤 delay(ms)만큼 지나야 값이 바뀌는 훅
export function useDebounce<T>(value: T, delay = 300) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer); // 입력이 계속되면 이전 타이머 취소
  }, [value, delay]);

  return debounced;
}
