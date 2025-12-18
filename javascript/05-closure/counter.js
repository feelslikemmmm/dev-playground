// 클로저: 함수가 선언될 때의 렉시컬 환경을 기억하는 것
function createCounter(initial = 0) {
  let count = initial; // 외부에서 직접 접근할 수 없는 private 변수

  return {
    increase: () => ++count,
    decrease: () => --count,
    get: () => count,
  };
}

const counter = createCounter(10);
counter.increase();
counter.increase();
console.log(counter.get()); // 12
console.log(counter.count); // undefined — 은닉됨

export { createCounter };
