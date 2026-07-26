import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type RecentSearchState = {
  keywords: string[];
  push: (keyword: string) => void;
  remove: (keyword: string) => void;
};

export const useRecentSearch = create<RecentSearchState>()(
  persist(
    (set) => ({
      keywords: [],
      push: (keyword) =>
        set((s) => ({ keywords: [keyword, ...s.keywords.filter((k) => k !== keyword)].slice(0, 10) })),
      remove: (keyword) => set((s) => ({ keywords: s.keywords.filter((k) => k !== keyword) })),
    }),
    {
      name: 'recent-search', // localStorage 키
      storage: createJSONStorage(() => localStorage),
      version: 1,
    },
  ),
);
