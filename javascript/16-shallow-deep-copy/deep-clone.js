// 순환 참조까지 처리하는 깊은 복사
export function deepClone(value, seen = new WeakMap()) {
  if (value === null || typeof value !== 'object') return value;
  if (seen.has(value)) return seen.get(value);

  const copy = Array.isArray(value) ? [] : {};
  seen.set(value, copy);
  for (const key of Object.keys(value)) {
    copy[key] = deepClone(value[key], seen);
  }
  return copy;
}

const a = { name: 'a' };
a.self = a;
const b = deepClone(a);
console.log(b.self === b); // true
