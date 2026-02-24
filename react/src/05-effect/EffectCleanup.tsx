import { useEffect, useState } from 'react';

export default function EffectCleanup() {
  const [width, setWidth] = useState(window.innerWidth);
  const [userId, setUserId] = useState(1);
  const [user, setUser] = useState<{ name: string } | null>(null);

  // 구독 + 클린업
  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // 의존성이 바뀔 때마다 실행, 이전 요청 결과 무시
  useEffect(() => {
    let ignore = false;
    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
      .then((r) => r.json())
      .then((data) => {
        if (!ignore) setUser(data);
      });
    return () => {
      ignore = true;
    };
  }, [userId]);

  return (
    <div>
      <p>width: {width}</p>
      <button onClick={() => setUserId((id) => id + 1)}>다음 유저</button>
      <p>{user?.name}</p>
    </div>
  );
}
