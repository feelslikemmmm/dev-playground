console.log('1. 동기 코드');

setTimeout(() => console.log('4. 매크로태스크 (setTimeout)'), 0);

Promise.resolve().then(() => console.log('3. 마이크로태스크 (Promise)'));

console.log('2. 동기 코드');

// 출력 순서: 1 → 2 → 3 → 4
// 콜 스택이 비면 → 마이크로태스크 큐를 전부 비우고 → 매크로태스크 하나 실행
