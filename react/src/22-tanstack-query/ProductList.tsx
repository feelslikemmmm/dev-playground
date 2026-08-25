import { useProducts } from './useProducts';

export default function ProductList({ category }: { category: string }) {
  const { data, isPending, isError, error, refetch } = useProducts(category);

  if (isPending) return <p>불러오는 중...</p>;
  if (isError)
    return (
      <div>
        <p>{error.message}</p>
        <button onClick={() => refetch()}>다시 시도</button>
      </div>
    );

  return (
    <ul>
      {data.map((p) => (
        <li key={p.id}>
          {p.title} - ${p.price}
        </li>
      ))}
    </ul>
  );
}
