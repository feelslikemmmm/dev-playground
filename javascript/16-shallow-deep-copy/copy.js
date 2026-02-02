const original = {
  name: 'mone',
  tags: ['fe'],
  createdAt: new Date('2026-01-01'),
};

// 얕은 복사: 중첩 참조는 공유
const shallow = { ...original };
shallow.tags.push('react');
console.log(original.tags); // ['fe', 'react'] — 원본도 바뀜

// JSON 방식: Date가 문자열이 되는 문제
const json = JSON.parse(JSON.stringify(original));
console.log(typeof json.createdAt); // string

// structuredClone: Date, Map, Set까지 복사
const deep = structuredClone(original);
deep.tags.push('ts');
console.log(original.tags.length, deep.tags.length); // 2 3
console.log(deep.createdAt instanceof Date); // true
