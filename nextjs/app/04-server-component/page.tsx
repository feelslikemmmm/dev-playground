import { LikeButton } from './LikeButton';

// 기본은 서버 컴포넌트: 서버에서만 실행, JS 번들에 포함되지 않는다
async function getPost() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts/1');
  return res.json() as Promise<{ id: number; title: string; body: string }>;
}

export default async function Page() {
  const post = await getPost();

  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
      {/* 상호작용이 필요한 부분만 클라이언트 컴포넌트로 */}
      <LikeButton postId={post.id} />
    </article>
  );
}
