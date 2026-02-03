// enum은 런타임 코드가 생성되고 트리 셰이킹이 어렵다
enum Direction {
  Up = 'UP',
  Down = 'DOWN',
}

// as const 객체 + 타입 추출이 더 가볍다
const ROLE = {
  ADMIN: 'admin',
  MEMBER: 'member',
  GUEST: 'guest',
} as const;

type Role = (typeof ROLE)[keyof typeof ROLE]; // 'admin' | 'member' | 'guest'

function canWrite(role: Role) {
  return role !== ROLE.GUEST;
}

console.log(Direction.Up, canWrite(ROLE.MEMBER), canWrite('guest'));
