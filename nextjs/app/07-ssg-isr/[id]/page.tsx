type Product = { id: number; title: string; price: number };

// ISR: 정적으로 만들고 60초마다 백그라운드 재생성
export const revalidate = 60;

export async function generateStaticParams() {
  const res = await fetch('https://dummyjson.com/products?limit=5');
  const { products } = (await res.json()) as { products: Product[] };
  return products.map((p) => ({ id: String(p.id) }));
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product: Product = await fetch(`https://dummyjson.com/products/${id}`).then((r) => r.json());

  return (
    <div>
      <h1>{product.title}</h1>
      <p>${product.price}</p>
    </div>
  );
}
