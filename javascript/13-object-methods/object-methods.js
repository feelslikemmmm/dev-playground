const prices = { americano: 4500, latte: 5000, mocha: 5500 };

// entries → 변환 → fromEntries 패턴
const discounted = Object.fromEntries(
  Object.entries(prices).map(([k, v]) => [k, v * 0.9]),
);
console.log(discounted);

// keys / values
console.log(Object.keys(prices).length); // 3
console.log(Math.max(...Object.values(prices))); // 5500

// assign vs 스프레드
const base = { theme: 'light', lang: 'ko' };
const merged = { ...base, theme: 'dark' };
console.log(merged);

// 특정 키만 고르기
const pick = (obj, keys) => Object.fromEntries(keys.map((k) => [k, obj[k]]));
console.log(pick(prices, ['latte']));
