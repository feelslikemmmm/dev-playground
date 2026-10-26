export default async function LoginPage({ searchParams }: { searchParams: Promise<{ redirect?: string }> }) {
  const { redirect = '/' } = await searchParams;
  return (
    <form action="/api/login" method="post">
      <input type="hidden" name="redirect" value={redirect} />
      <button>로그인</button>
    </form>
  );
}
