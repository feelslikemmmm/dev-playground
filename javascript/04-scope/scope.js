const global = '전역';

function outer() {
  const outerVar = 'outer';

  function inner() {
    const innerVar = 'inner';
    // 스코프 체인: inner → outer → 전역 순서로 식별자를 찾는다
    console.log(innerVar, outerVar, global);
  }

  inner();
}

outer();

// 렉시컬 스코프: 함수가 "어디서 호출됐는지"가 아니라 "어디서 정의됐는지"로 결정
const x = 1;
function foo() {
  console.log(x);
}
function bar() {
  const x = 10;
  foo();
}
bar(); // 1
