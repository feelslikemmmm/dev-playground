async function getSlowData() {
  await new Promise((r) => setTimeout(r, 1500));
  if (Math.random() < 0.3) throw new Error('랜덤 에러');
  return ['a', 'b', 'c'];
}

export default async function Page() {
  const data = await getSlowData();
  return <ul>{data.map((d) => <li key={d}>{d}</li>)}</ul>;
}
