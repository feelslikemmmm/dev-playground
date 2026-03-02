setTimeout(() => console.log('A timeout'), 0);

queueMicrotask(() => console.log('B microtask'));

Promise.resolve()
  .then(() => {
    console.log('C then1');
    setTimeout(() => console.log('D 안쪽 timeout'), 0);
  })
  .then(() => console.log('E then2'));

(async () => {
  console.log('F async 시작 (동기)');
  await null;
  console.log('G await 이후 (마이크로태스크)');
})();

console.log('H 동기');

// 예상: F → H → B → C → G → E → A → D
