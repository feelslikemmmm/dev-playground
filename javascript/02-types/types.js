// 원시 타입: 값 자체가 복사된다
let a = 10;
let b = a;
b = 20;
console.log(a, b); // 10 20

// 참조 타입: 주소(참조)가 복사된다
const obj1 = { score: 10 };
const obj2 = obj1;
obj2.score = 20;
console.log(obj1.score); // 20 — 같은 객체를 가리킴

// typeof 결과 정리
console.log(typeof 1); // number
console.log(typeof 'a'); // string
console.log(typeof null); // object (언어 초기의 버그)
console.log(typeof undefined); // undefined
console.log(typeof Symbol()); // symbol
console.log(typeof 10n); // bigint
console.log(typeof []); // object
console.log(typeof function () {}); // function
