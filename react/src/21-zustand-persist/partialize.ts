import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type UiState = { sidebarOpen: boolean; tempInput: string; toggle: () => void };

// 일부 필드만 저장하기
export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      sidebarOpen: true,
      tempInput: '',
      toggle: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
    }),
    { name: 'ui', partialize: (s) => ({ sidebarOpen: s.sidebarOpen }) },
  ),
);
