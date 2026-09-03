import type { Metadata } from 'next';

type Props = { params: Promise<{ id: string }> };

async function getProduct(id: string) {
  return fetch(`https://dummyjson.com/products/${id}`).then((r) => r.json()) as Promise<{
    title: string;
    description: string;
    thumbnail: string;
  }>;
}

// 페이지별 동적 메타데이터 (같은 fetch는 page와 공유돼서 한 번만 요청)
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = await getProduct(id);
  return {
    title: product.title,
    description: product.description,
    openGraph: { images: [product.thumbnail] },
  };
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  const product = await getProduct(id);
  return <h1>{product.title}</h1>;
}
