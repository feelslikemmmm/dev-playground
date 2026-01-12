const orders = [
  { id: 1, item: '아메리카노', price: 4500, qty: 2 },
  { id: 2, item: '라떼', price: 5000, qty: 1 },
  { id: 3, item: '케이크', price: 6500, qty: 0 },
];

// map: 변환
const names = orders.map((o) => o.item);

// filter: 조건에 맞는 것만
const valid = orders.filter((o) => o.qty > 0);

// reduce: 누적
const total = valid.reduce((sum, o) => sum + o.price * o.qty, 0);

console.log(names); // ['아메리카노', '라떼', '케이크']
console.log(valid.length); // 2
console.log(total); // 14000

// reduce로 그룹핑
const byPrice = orders.reduce((acc, o) => {
  const key = o.price >= 5000 ? 'high' : 'low';
  (acc[key] ??= []).push(o.item);
  return acc;
}, {});
console.log(byPrice);
