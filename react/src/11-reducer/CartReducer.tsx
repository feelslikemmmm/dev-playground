import { useReducer } from 'react';

type CartItem = { id: number; name: string; qty: number };
type Action =
  | { type: 'add'; item: Omit<CartItem, 'qty'> }
  | { type: 'remove'; id: number }
  | { type: 'changeQty'; id: number; qty: number };

function cartReducer(state: CartItem[], action: Action): CartItem[] {
  switch (action.type) {
    case 'add': {
      const exists = state.find((i) => i.id === action.item.id);
      if (exists) return state.map((i) => (i.id === action.item.id ? { ...i, qty: i.qty + 1 } : i));
      return [...state, { ...action.item, qty: 1 }];
    }
    case 'remove':
      return state.filter((i) => i.id !== action.id);
    case 'changeQty':
      return state.map((i) => (i.id === action.id ? { ...i, qty: Math.max(1, action.qty) } : i));
  }
}

export default function CartReducer() {
  const [cart, dispatch] = useReducer(cartReducer, []);
  return (
    <div>
      <button onClick={() => dispatch({ type: 'add', item: { id: 1, name: '티셔츠' } })}>티셔츠 담기</button>
      <ul>
        {cart.map((i) => (
          <li key={i.id}>
            {i.name} x {i.qty} <button onClick={() => dispatch({ type: 'remove', id: i.id })}>삭제</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export { cartReducer };
