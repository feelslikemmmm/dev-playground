// 타입 추론: 초기값으로 타입이 결정된다
let count = 0; // number
const title = 'TS 공부'; // 리터럴 타입 'TS 공부'

// 명시적 타입
let tags: string[] = ['ts'];
let pair: [string, number] = ['age', 30]; // 튜플
let maybe: string | undefined;

// 객체 타입
const user: { id: number; name: string; email?: string } = {
  id: 1,
  name: 'mone',
};

// 함수 반환 타입은 추론되지만, 공개 API는 명시하는 편
function add(a: number, b: number): number {
  return a + b;
}

console.log(count, title, tags, pair, maybe, user, add(1, 2));
