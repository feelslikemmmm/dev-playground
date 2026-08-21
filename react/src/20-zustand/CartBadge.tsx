import { useShallow } from 'zustand/react/shallow';
import { selectTotal, useCartStore } from './cartStore';

export default function CartBadge() {
  const count = useCartStore((s) => s.items.length);
  const total = useCartStore(selectTotal);
  // 여러 값을 객체로 꺼낼 때는 useShallow로 얕은 비교
  const { add, clear } = useCartStore(useShallow((s) => ({ add: s.add, clear: s.clear })));

  return (
    <div>
      <p>
        {count}개 / {total.toLocaleString()}원
      </p>
      <button onClick={() => add({ id: 1, name: '모자', price: 19000 })}>담기</button>
      <button onClick={clear}>비우기</button>
    </div>
  );
}
