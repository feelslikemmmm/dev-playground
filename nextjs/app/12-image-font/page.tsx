import Image from 'next/image';
import localFont from 'next/font/local';

const pretendard = localFont({
  src: './fonts/PretendardVariable.woff2',
  display: 'swap',
  weight: '45 920',
});

export default function Page() {
  return (
    <main className={pretendard.className}>
      {/* 자동 리사이즈, WebP/AVIF 변환, lazy loading, CLS 방지 */}
      <Image src="/hero.jpg" alt="배너" width={1200} height={600} priority sizes="100vw" />
      <Image src="https://picsum.photos/400/300" alt="썸네일" width={400} height={300} />
    </main>
  );
}
