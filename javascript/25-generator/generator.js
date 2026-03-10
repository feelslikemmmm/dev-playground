function* idGenerator(prefix = 'id') {
  let n = 1;
  while (true) {
    const reset = yield `${prefix}-${n++}`;
    if (reset) n = 1;
  }
}

const ids = idGenerator('post');
console.log(ids.next().value); // post-1
console.log(ids.next().value); // post-2
console.log(ids.next(true).value); // post-1 (next로 값을 넘겨 리셋)

// 유한 제너레이터는 for...of로 순회 가능
function* range(start, end, step = 1) {
  for (let i = start; i < end; i += step) yield i;
}
console.log([...range(0, 10, 3)]); // [0, 3, 6, 9]
