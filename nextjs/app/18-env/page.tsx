// 서버 전용 환경 변수: 클라이언트 번들에 포함되지 않는다
const apiSecret = process.env.API_SECRET;

// NEXT_PUBLIC_ 접두사: 빌드 시 클라이언트 코드에 값이 박힌다
const publicUrl = process.env.NEXT_PUBLIC_API_URL;

export default function Page() {
  return (
    <div>
      <p>public url: {publicUrl}</p>
      <p>secret 설정 여부: {apiSecret ? 'O' : 'X'}</p>
    </div>
  );
}
