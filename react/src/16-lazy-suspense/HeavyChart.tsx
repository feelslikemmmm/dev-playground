// 무거운 라이브러리를 쓴다고 가정한 컴포넌트
export default function HeavyChart() {
  const data = [3, 7, 4, 9, 5];
  return (
    <svg width={200} height={100}>
      {data.map((v, i) => (
        <rect key={i} x={i * 40} y={100 - v * 10} width={30} height={v * 10} fill="#3f5794" />
      ))}
    </svg>
  );
}
