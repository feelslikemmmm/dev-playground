import { createContext, useContext, useReducer, type Dispatch, type ReactNode } from 'react';

type State = { step: number };
type Action = { type: 'next' } | { type: 'prev' };

const reducer = (s: State, a: Action): State => ({ step: a.type === 'next' ? s.step + 1 : Math.max(0, s.step - 1) });

const StepContext = createContext<[State, Dispatch<Action>] | null>(null);

export function StepProvider({ children }: { children: ReactNode }) {
  return <StepContext.Provider value={useReducer(reducer, { step: 0 })}>{children}</StepContext.Provider>;
}

export const useStep = () => useContext(StepContext)!;
