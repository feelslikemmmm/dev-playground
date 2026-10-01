import { createContext, useContext, useState, type ReactNode } from 'react';

type TabsContextValue = { value: string; setValue: (v: string) => void };
const TabsContext = createContext<TabsContextValue | null>(null);

const useTabs = () => {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error('Tabs 안에서 사용하세요');
  return ctx;
};

function Tabs({ defaultValue, children }: { defaultValue: string; children: ReactNode }) {
  const [value, setValue] = useState(defaultValue);
  return <TabsContext.Provider value={{ value, setValue }}>{children}</TabsContext.Provider>;
}

function List({ children }: { children: ReactNode }) {
  return <div role="tablist">{children}</div>;
}

function Trigger({ value, children }: { value: string; children: ReactNode }) {
  const ctx = useTabs();
  return (
    <button role="tab" aria-selected={ctx.value === value} onClick={() => ctx.setValue(value)}>
      {children}
    </button>
  );
}

function Panel({ value, children }: { value: string; children: ReactNode }) {
  return useTabs().value === value ? <div role="tabpanel">{children}</div> : null;
}

Tabs.List = List;
Tabs.Trigger = Trigger;
Tabs.Panel = Panel;
export default Tabs;
