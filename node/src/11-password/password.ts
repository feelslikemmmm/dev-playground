import bcrypt from 'bcrypt';

const ROUNDS = 12;

// 단방향 해시 + 솔트 (같은 비밀번호도 매번 다른 해시)
export function hashPassword(plain: string) {
  return bcrypt.hash(plain, ROUNDS);
}

export function verifyPassword(plain: string, hashed: string) {
  return bcrypt.compare(plain, hashed);
}
