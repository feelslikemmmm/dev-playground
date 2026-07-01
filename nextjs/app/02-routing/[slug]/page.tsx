type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ tab?: string }> };

// /02-routing/hello?tab=review
export default async function PostPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { tab = 'info' } = await searchParams;

  return (
    <article>
      <h1>{slug}</h1>
      <p>현재 탭: {tab}</p>
    </article>
  );
}

// 빌드 시 미리 만들 경로
export function generateStaticParams() {
  return [{ slug: 'hello' }, { slug: 'nextjs' }];
}
