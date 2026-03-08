interface ApiResponse {
  data: {
    user: { id: number; name: string; roles: ('admin' | 'member')[] };
    meta: { total: number };
  };
}

// 인덱스 접근으로 중첩 타입 꺼내기
type User = ApiResponse['data']['user'];
type Role = User['roles'][number]; // 'admin' | 'member'
type Meta = ApiResponse['data']['meta'];

const role: Role = 'admin';
const meta: Meta = { total: 10 };

// 배열 요소 타입
const products = [
  { id: 1, price: 1000 },
  { id: 2, price: 2000 },
];
type Product = (typeof products)[number];

const p: Product = { id: 3, price: 3000 };
console.log(role, meta, p);
