// 서버 응답 공통 형태
interface ApiSuccess<T> {
  ok: true;
  data: T;
}
interface ApiFailure {
  ok: false;
  error: { code: string; message: string };
}
type ApiResult<T> = ApiSuccess<T> | ApiFailure;

// 엔드포인트별 요청/응답 타입을 한곳에 모은다
interface Endpoints {
  'GET /products': { query: { page: number }; response: { id: number; name: string }[] };
  'POST /cart': { body: { productId: number; qty: number }; response: { cartId: string } };
}

async function api<K extends keyof Endpoints>(
  key: K,
  init?: Omit<Endpoints[K], 'response'>,
): Promise<ApiResult<Endpoints[K]['response']>> {
  const [method, path] = (key as string).split(' ');
  const res = await fetch(path, { method, body: JSON.stringify((init as { body?: unknown })?.body) });
  return res.json();
}

async function main() {
  const result = await api('GET /products', { query: { page: 1 } });
  if (result.ok) result.data.forEach((p) => console.log(p.name));
  else console.error(result.error.message);
}

console.log(main);
