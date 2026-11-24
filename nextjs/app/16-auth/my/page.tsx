import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { logout } from '../actions';

export default async function MyPage() {
  const session = (await cookies()).get('session');
  if (!session) redirect('/16-auth');

  return (
    <form action={logout}>
      <p>로그인됨</p>
      <button>로그아웃</button>
    </form>
  );
}
