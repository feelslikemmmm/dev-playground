// extends로 제네릭에 조건 걸기
function getLength<T extends { length: number }>(value: T) {
  return value.length;
}

getLength('hello');
getLength([1, 2]);
// getLength(10); // 에러: length 없음

// keyof 제약으로 안전한 프로퍼티 접근
function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = { id: 1, name: 'mone', active: true };
const name = getProp(user, 'name'); // string
const active = getProp(user, 'active'); // boolean
// getProp(user, 'age'); // 에러

// 기본 타입 매개변수
interface Paginated<T = unknown> {
  items: T[];
  nextCursor: string | null;
}

const page: Paginated<string> = { items: ['a'], nextCursor: null };
console.log(name, active, page);
