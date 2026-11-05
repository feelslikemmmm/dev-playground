export default async function Feed() {
  await new Promise((r) => setTimeout(r, 800));
  return <p>피드는 따로 로딩된다</p>;
}
