// 한 번만 실행되는 함수
export function once(fn) {
  let called = false;
  let result;

  return function (...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }
    return result;
  };
}

const init = once(() => {
  console.log('초기화!');
  return 42;
});

init(); // 초기화!
init(); // 출력 없음
