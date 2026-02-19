const ok = (ms, v) => new Promise((r) => setTimeout(() => r(v), ms));
const fail = (ms, msg) => new Promise((_, j) => setTimeout(() => j(new Error(msg)), ms));

// all: 전부 성공해야 성공, 하나라도 실패하면 즉시 실패
Promise.all([ok(100, 'a'), ok(50, 'b')]).then(console.log); // ['a', 'b'] (순서 유지)

// allSettled: 결과를 전부 받아 본다
Promise.allSettled([ok(10, 'a'), fail(20, 'x')]).then((rs) =>
  console.log(rs.map((r) => r.status)), // ['fulfilled', 'rejected']
);

// race: 가장 먼저 settled된 것
Promise.race([ok(100, 'slow'), ok(10, 'fast')]).then(console.log); // fast

// any: 가장 먼저 성공한 것 (전부 실패하면 AggregateError)
Promise.any([fail(10, 'x'), ok(50, 'first success')]).then(console.log);
