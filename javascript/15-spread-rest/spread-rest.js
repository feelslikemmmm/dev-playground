// rest: 나머지를 배열/객체로 모으기
function sum(...nums) {
  return nums.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3));

const { password, ...safeUser } = { id: 1, name: 'mone', password: '1234' };
console.log(safeUser); // { id: 1, name: 'mone' }

// spread: 펼치기
const a = [1, 2];
const b = [...a, 3];
console.log(b);

const defaults = { page: 1, size: 20 };
const query = { ...defaults, size: 50 };
console.log(query);

// 문자열도 이터러블이라 펼칠 수 있다
console.log([...'안녕']); // ['안', '녕']
