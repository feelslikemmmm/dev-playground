export function timeAgo(date, now = new Date()) {
  const rtf = new Intl.RelativeTimeFormat('ko', { numeric: 'auto' });
  const sec = Math.round((date - now) / 1000);
  const units = [
    ['year', 31536000],
    ['month', 2592000],
    ['day', 86400],
    ['hour', 3600],
    ['minute', 60],
  ];
  for (const [unit, s] of units) {
    if (Math.abs(sec) >= s) return rtf.format(Math.round(sec / s), unit);
  }
  return '방금 전';
}

console.log(timeAgo(new Date(Date.now() - 5 * 60 * 1000))); // 5분 전
