const users = [
  { name: 'a', team: 'product' },
  { name: 'b', team: 'design' },
  { name: 'c', team: 'product' },
];

// Object.groupBy (ES2024)
const grouped = Object.groupBy(users, (u) => u.team);
console.log(grouped.product.map((u) => u.name)); // ['a', 'c']

// toSorted: 원본 유지
const sorted = users.toSorted((x, y) => x.name.localeCompare(y.name));
console.log(sorted === users); // false
