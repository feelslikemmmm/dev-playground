import { Suspense, use } from 'react';

const userPromise = fetch('https://jsonplaceholder.typicode.com/users/1').then((r) => r.json());

function UserName({ promise }: { promise: Promise<{ name: string }> }) {
  const user = use(promise); // resolve될 때까지 Suspense
  return <p>{user.name}</p>;
}

export default function UsePromise() {
  return (
    <Suspense fallback={<p>로딩...</p>}>
      <UserName promise={userPromise} />
    </Suspense>
  );
}
