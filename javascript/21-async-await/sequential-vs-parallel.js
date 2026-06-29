const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const ids = [1, 2, 3];

console.time('순차');
for (const id of ids) {
  await sleep(100); // 300ms
}
console.timeEnd('순차');

console.time('병렬');
await Promise.all(ids.map(() => sleep(100))); // 100ms
console.timeEnd('병렬');
