import { createContext, useContext, useState, type ReactNode } from 'react';

type Theme = 'light' | 'dark';
type ThemeContextValue = { theme: Theme; toggle: () => void };

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');
  const toggle = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'));
  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>;
}

// Provider 밖에서 쓰면 바로 알 수 있게
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme은 ThemeProvider 안에서 사용해야 합니다');
  return ctx;
}

function ToggleButton() {
  const { theme, toggle } = useTheme();
  return <button onClick={toggle}>현재: {theme}</button>;
}

export default function ContextExample() {
  return (
    <ThemeProvider>
      <ToggleButton />
    </ThemeProvider>
  );
}
