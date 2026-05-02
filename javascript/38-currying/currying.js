// 커링: 여러 인자를 받는 함수를 인자 하나씩 받는 함수들의 체인으로
const curry =
  (fn) =>
  (...args) =>
    args.length >= fn.length ? fn(...args) : (...rest) => curry(fn)(...args, ...rest);

const add3 = (a, b, c) => a + b + c;
const curried = curry(add3);
console.log(curried(1)(2)(3), curried(1, 2)(3)); // 6 6

// 함수 합성
const pipe =
  (...fns) =>
  (x) =>
    fns.reduce((v, f) => f(v), x);

const trim = (s) => s.trim();
const lower = (s) => s.toLowerCase();
const slugify = (s) => s.replace(/\s+/g, '-');

console.log(pipe(trim, lower, slugify)('  Hello React World ')); // hello-react-world
