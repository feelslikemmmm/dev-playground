import { create } from 'zustand';

type CartItem = { id: number; name: string; price: number; qty: number };

type CartState = {
  items: CartItem[];
  add: (item: Omit<CartItem, 'qty'>) => void;
  remove: (id: number) => void;
  clear: () => void;
};

export const useCartStore = create<CartState>((set) => ({
  items: [],
  add: (item) =>
    set((state) => {
      const exists = state.items.find((i) => i.id === item.id);
      return {
        items: exists
          ? state.items.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i))
          : [...state.items, { ...item, qty: 1 }],
      };
    }),
  remove: (id) => set((state) => ({ items: state.items.filter((i) => i.id !== id) })),
  clear: () => set({ items: [] }),
}));

// 파생 값은 selector로
export const selectTotal = (s: CartState) => s.items.reduce((sum, i) => sum + i.price * i.qty, 0);
