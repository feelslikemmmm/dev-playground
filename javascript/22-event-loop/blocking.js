// 무거운 동기 작업은 렌더링과 이벤트를 막는다
function heavy() {
  const start = Date.now();
  while (Date.now() - start < 500) {}
}

setTimeout(() => console.log('타이머는 500ms 뒤에야 실행'), 0);
heavy();
console.log('heavy 끝');
