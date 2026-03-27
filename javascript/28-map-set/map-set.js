// Map: 키에 어떤 타입이든 쓸 수 있고 순서가 보장된다
const visits = new Map();
const userObj = { id: 1 };
visits.set(userObj, 3);
visits.set('guest', 1);
console.log(visits.get(userObj), visits.size); // 3 2

for (const [key, value] of visits) console.log(key, value);

// Set: 중복 제거
const tags = new Set(['react', 'ts', 'react']);
console.log([...tags]); // ['react', 'ts']
console.log(tags.has('ts')); // true

// 교집합 / 차집합
const a = new Set([1, 2, 3]);
const b = new Set([2, 3, 4]);
console.log([...a].filter((x) => b.has(x))); // [2, 3]
console.log([...a].filter((x) => !b.has(x))); // [1]
