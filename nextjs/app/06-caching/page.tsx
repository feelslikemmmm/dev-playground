// Next 15부터 fetch는 기본적으로 캐시하지 않는다 (no-store)
async function getRates() {
  const res = await fetch('https://api.exchangerate-api.com/v4/latest/KRW', {
    next: { revalidate: 3600, tags: ['rates'] }, // 1시간마다 재검증
  });
  return res.json() as Promise<{ rates: Record<string, number> }>;
}

async function getNow() {
  const res = await fetch('https://worldtimeapi.org/api/timezone/Asia/Seoul', { cache: 'no-store' });
  return res.json() as Promise<{ datetime: string }>;
}

export default async function Page() {
  const [rates, now] = await Promise.all([getRates(), getNow()]);
  return (
    <div>
      <p>USD: {rates.rates.USD}</p>
      <p>현재 시각(매 요청): {now.datetime}</p>
    </div>
  );
}
