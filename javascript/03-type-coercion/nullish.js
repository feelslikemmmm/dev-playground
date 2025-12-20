const settings = { volume: 0, title: '' };

console.log(settings.volume || 50); // 50 — 0이 무시됨
console.log(settings.volume ?? 50); // 0 — 의도한 값

console.log(settings.title || '제목 없음'); // '제목 없음'
console.log(settings.title ?? '제목 없음'); // ''
