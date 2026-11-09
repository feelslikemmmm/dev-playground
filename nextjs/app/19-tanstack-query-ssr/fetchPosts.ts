export async function fetchPosts(): Promise<{ id: number; title: string }[]> {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10');
  return res.json();
}
