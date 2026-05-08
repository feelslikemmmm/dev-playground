export function memoize(fn, getKey = (...args) => JSON.stringify(args)) {
  const cache = new Map();
  return (...args) => {
    const key = getKey(...args);
    if (cache.has(key)) return cache.get(key);
    const result = fn(...args);
    cache.set(key, result);
    return result;
  };
}

const slowFib = (n) => (n < 2 ? n : slowFib(n - 1) + slowFib(n - 2));

const fib = memoize((n) => (n < 2 ? n : fib(n - 1) + fib(n - 2)));

console.time('memo');
console.log(fib(80));
console.timeEnd('memo');

console.time('slow');
console.log(slowFib(32));
console.timeEnd('slow');
