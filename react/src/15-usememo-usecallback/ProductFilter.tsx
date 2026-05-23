import { memo, useCallback, useMemo, useState } from 'react';

const products = Array.from({ length: 2000 }, (_, i) => ({ id: i, name: `상품 ${i}`, price: (i % 50) * 1000 }));

const Row = memo(function Row({ name, onSelect }: { name: string; onSelect: (n: string) => void }) {
  return <li onClick={() => onSelect(name)}>{name}</li>;
});

export default function ProductFilter() {
  const [maxPrice, setMaxPrice] = useState(20000);
  const [selected, setSelected] = useState('');

  // 비싼 계산은 의존성이 바뀔 때만
  const filtered = useMemo(() => products.filter((p) => p.price <= maxPrice).slice(0, 50), [maxPrice]);

  // memo 자식에 넘기는 함수는 참조를 고정
  const onSelect = useCallback((name: string) => setSelected(name), []);

  return (
    <div>
      <input type="range" min={0} max={49000} step={1000} value={maxPrice} onChange={(e) => setMaxPrice(+e.target.value)} />
      <p>선택: {selected}</p>
      <ul>{filtered.map((p) => <Row key={p.id} name={p.name} onSelect={onSelect} />)}</ul>
    </div>
  );
}
