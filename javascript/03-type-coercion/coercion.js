// 암묵적 타입 변환
console.log(1 + '2'); // '12' — 문자열 연결
console.log('3' * '4'); // 12 — 숫자로 변환
console.log(true + 1); // 2
console.log([] + {}); // '[object Object]'

// == 는 타입 변환 후 비교, === 는 타입까지 비교
console.log(0 == ''); // true
console.log(0 === ''); // false
console.log(null == undefined); // true
console.log(null === undefined); // false
console.log(NaN === NaN); // false
console.log(Number.isNaN(NaN)); // true

// falsy 값 8개
const falsy = [false, 0, -0, 0n, '', null, undefined, NaN];
console.log(falsy.every((v) => !v)); // true
