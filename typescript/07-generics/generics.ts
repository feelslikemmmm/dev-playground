// 제네릭: 타입을 매개변수처럼 받는다
function first<T>(arr: T[]): T | undefined {
  return arr[0];
}

const n = first([1, 2, 3]); // number | undefined
const s = first(['a']); // string | undefined

// 제네릭으로 API 응답 타입 재사용
interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}

interface User {
  id: number;
  name: string;
}

async function fetchJson<T>(url: string): Promise<ApiResponse<T>> {
  const res = await fetch(url);
  const data = (await res.json()) as T;
  return { data, status: res.status };
}

async function main() {
  const { data } = await fetchJson<User[]>('/api/users');
  data.forEach((user) => console.log(user.name));
}

console.log(n, s, main);
