// 옵저버 패턴으로 만든 작은 상태 저장소 (Zustand 흉내)
export function createStore(initial) {
  let state = initial;
  const listeners = new Set();

  return {
    getState: () => state,
    setState(partial) {
      state = { ...state, ...(typeof partial === 'function' ? partial(state) : partial) };
      listeners.forEach((l) => l(state));
    },
    subscribe(l) {
      listeners.add(l);
      return () => listeners.delete(l);
    },
  };
}

const store = createStore({ count: 0 });
store.subscribe((s) => console.log('count:', s.count));
store.setState((s) => ({ count: s.count + 1 }));
