'use strict';

// 1. 일반 함수 호출: strict 모드에서 this는 undefined
function plain() {
  return this;
}
console.log(plain()); // undefined

// 2. 메서드 호출: 점 앞의 객체
const user = {
  name: 'mone',
  hello() {
    return `hi ${this.name}`;
  },
};
console.log(user.hello()); // hi mone

// 3. 생성자 호출: 새로 만들어진 인스턴스
function Person(name) {
  this.name = name;
}
console.log(new Person('nakwon').name);

// 4. 명시적 바인딩: call/apply/bind
console.log(user.hello.call({ name: 'other' })); // hi other

// 화살표 함수는 자신의 this가 없고 상위 스코프의 this를 쓴다
const timer = {
  seconds: 0,
  start() {
    setTimeout(() => {
      this.seconds += 1;
      console.log(this.seconds); // 1
    }, 0);
  },
};
timer.start();
