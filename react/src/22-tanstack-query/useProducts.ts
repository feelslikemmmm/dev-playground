import { useQuery } from '@tanstack/react-query';

type Product = { id: number; title: string; price: number };

// 쿼리 키는 팩토리로 관리
export const productKeys = {
  all: ['products'] as const,
  list: (category: string) => [...productKeys.all, 'list', category] as const,
  detail: (id: number) => [...productKeys.all, 'detail', id] as const,
};

async function fetchProducts(category: string): Promise<Product[]> {
  const res = await fetch(`https://dummyjson.com/products/category/${category}`);
  if (!res.ok) throw new Error('상품을 불러오지 못했습니다');
  return (await res.json()).products;
}

export function useProducts(category: string) {
  return useQuery({
    queryKey: productKeys.list(category),
    queryFn: () => fetchProducts(category),
    staleTime: 60 * 1000, // 1분 동안은 fresh → 재요청 X
  });
}
