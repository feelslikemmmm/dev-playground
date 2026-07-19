type User = { id: number; name: string };
type Post = { id: number; title: string };

async function getUser(id: number): Promise<User> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  if (!res.ok) throw new Error('유저를 불러오지 못했습니다');
  return res.json();
}

async function getPosts(userId: number): Promise<Post[]> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
  return res.json();
}

export default async function Page() {
  // 서로 의존하지 않는 요청은 병렬로
  const [user, posts] = await Promise.all([getUser(1), getPosts(1)]);

  return (
    <div>
      <h1>{user.name}의 글</h1>
      <ul>
        {posts.map((p) => (
          <li key={p.id}>{p.title}</li>
        ))}
      </ul>
    </div>
  );
}
