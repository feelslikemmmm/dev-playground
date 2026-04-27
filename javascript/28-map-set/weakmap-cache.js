const cache = new WeakMap();

function expensive(obj) {
  if (cache.has(obj)) return cache.get(obj);
  const result = Object.keys(obj).length * 100; // 무거운 계산이라고 가정
  cache.set(obj, result);
  return result;
}

const data = { a: 1, b: 2 };
console.log(expensive(data), expensive(data)); // 두 번째는 캐시
