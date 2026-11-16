export default function Page() {
  return (
    <div>
      <h1>배포 체크리스트</h1>
      <ul>
        <li>환경 변수 등록 (Preview / Production 분리)</li>
        <li>next build 로그에서 라우트별 렌더링 방식 확인 (○ 정적, ƒ 동적)</li>
        <li>번들 분석으로 큰 의존성 확인</li>
        <li>이미지 remotePatterns 확인</li>
      </ul>
    </div>
  );
}
