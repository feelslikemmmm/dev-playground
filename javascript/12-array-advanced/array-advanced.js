const posts = [
  { id: 1, tags: ['react', 'hooks'], published: true },
  { id: 2, tags: ['ts'], published: false },
  { id: 3, tags: ['react', 'next'], published: true },
];

// flatMap: map 후 한 단계 평탄화
const allTags = [...new Set(posts.flatMap((p) => p.tags))];
console.log(allTags); // ['react', 'hooks', 'ts', 'next']

// some / every
console.log(posts.some((p) => !p.published)); // true
console.log(posts.every((p) => p.tags.length > 0)); // true

// find / findIndex / findLast
console.log(posts.find((p) => p.tags.includes('next'))?.id); // 3
console.log(posts.findLastIndex((p) => p.published)); // 2

// at: 음수 인덱스
console.log(posts.at(-1).id); // 3
