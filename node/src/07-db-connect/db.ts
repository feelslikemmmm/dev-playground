import { Pool } from 'pg';
import { config } from '../06-env-config/config.js';

// 커넥션 풀: 요청마다 연결을 새로 만들지 않는다
export const pool = new Pool({ connectionString: config.DATABASE_URL, max: 10 });

export async function findUserByEmail(email: string) {
  // 파라미터 바인딩으로 SQL 인젝션 방지 ($1)
  const { rows } = await pool.query('SELECT id, email, nickname FROM users WHERE email = $1', [email]);
  return rows[0] ?? null;
}
