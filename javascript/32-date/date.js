const d = new Date('2026-03-15T09:30:00+09:00');

// 월은 0부터 시작
console.log(d.getMonth()); // 2

// Intl로 포맷
const fmt = new Intl.DateTimeFormat('ko-KR', { dateStyle: 'long', timeStyle: 'short', timeZone: 'Asia/Seoul' });
console.log(fmt.format(d)); // 2026년 3월 15일 오전 9:30

// 상대 시간
const rtf = new Intl.RelativeTimeFormat('ko', { numeric: 'auto' });
console.log(rtf.format(-1, 'day')); // 어제
console.log(rtf.format(3, 'hour')); // 3시간 후

// 두 날짜 차이 (일)
const diffDays = (a, b) => Math.round((b - a) / (1000 * 60 * 60 * 24));
console.log(diffDays(new Date('2026-01-01'), new Date('2026-03-01'))); // 59
