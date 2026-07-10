// type-challenges 풀이 (easy)

// Pick 직접 구현
type MyPick<T, K extends keyof T> = { [P in K]: T[P] };

// Readonly 직접 구현
type MyReadonly<T> = { readonly [P in keyof T]: T[P] };

// 튜플을 객체로
type TupleToObject<T extends readonly (string | number)[]> = { [V in T[number]]: V };

// 첫 번째 요소
type First<T extends any[]> = T extends [infer F, ...any[]] ? F : never;

// 길이
type Length<T extends readonly any[]> = T['length'];

const tuple = ['a', 'b'] as const;
type R1 = TupleToObject<typeof tuple>; // { a: 'a'; b: 'b' }
type R2 = First<[3, 2, 1]>; // 3
type R3 = Length<typeof tuple>; // 2

const r1: R1 = { a: 'a', b: 'b' };
const r2: R2 = 3;
const r3: R3 = 2;
const picked: MyPick<{ a: 1; b: 2 }, 'a'> = { a: 1 };
const ro: MyReadonly<{ x: number }> = { x: 1 };
console.log(r1, r2, r3, picked, ro);
