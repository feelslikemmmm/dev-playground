// any: 타입 검사를 끈다 — 무엇이든 가능
const a: any = 'hello';
a.foo.bar(); // 컴파일은 통과, 런타임 에러

// unknown: 무엇이든 담을 수 있지만, 쓰기 전에 좁혀야 한다
const u: unknown = JSON.parse('{"count": 3}');
// u.count; // 에러

if (typeof u === 'object' && u !== null && 'count' in u) {
  console.log((u as { count: number }).count);
}

// 외부 입력(API, JSON, localStorage)은 unknown으로 받는 습관
function parseNumber(input: unknown): number {
  if (typeof input === 'number') return input;
  if (typeof input === 'string' && !Number.isNaN(Number(input))) return Number(input);
  throw new TypeError('숫자가 아닙니다');
}

console.log(parseNumber('42'));
