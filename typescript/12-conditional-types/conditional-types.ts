// T extends U ? X : Y
type IsString<T> = T extends string ? true : false;
type A = IsString<'hi'>; // true
type B = IsString<1>; // false

// 유니온에는 분배된다
type NonNullish<T> = T extends null | undefined ? never : T;
type C = NonNullish<string | null | undefined>; // string

// infer: 타입을 추출
type UnwrapPromise<T> = T extends Promise<infer R> ? R : T;
type D = UnwrapPromise<Promise<number>>; // number

type ElementType<T> = T extends (infer E)[] ? E : never;
type E = ElementType<string[]>; // string

const a: A = true;
const c: C = 'ok';
const d: D = 1;
const e: E = 'x';
console.log(a, c, d, e);
