function* naturals() {
  let n = 1;
  while (true) yield n++;
}

function* take(iter, count) {
  for (const v of iter) {
    if (count-- <= 0) return;
    yield v;
  }
}

function* map(iter, fn) {
  for (const v of iter) yield fn(v);
}

console.log([...take(map(naturals(), (n) => n * n), 5)]); // [1,4,9,16,25]
