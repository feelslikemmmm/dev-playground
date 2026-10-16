'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function login(formData: FormData) {
  const email = String(formData.get('email'));
  const password = String(formData.get('password'));

  // 실제로는 서버 API로 검증
  if (!email || password.length < 8) return { error: '이메일 또는 비밀번호를 확인하세요' };

  const cookieStore = await cookies();
  cookieStore.set('session', 'fake-session-token', {
    httpOnly: true, // JS에서 접근 불가 → XSS로 탈취 방지
    secure: true,
    sameSite: 'lax', // CSRF 완화
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
  redirect('/16-auth/my');
}

export async function logout() {
  (await cookies()).delete('session');
  redirect('/16-auth');
}
