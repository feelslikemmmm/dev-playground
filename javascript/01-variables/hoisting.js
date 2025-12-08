// var는 함수 스코프 + 선언과 초기화(undefined)가 함께 호이스팅된다
console.log(a); // undefined
var a = 1;

// let/const는 호이스팅되지만 TDZ(Temporal Dead Zone) 때문에 선언 전에 접근하면 에러
try {
  console.log(b);
} catch (e) {
  console.log(e.name); // ReferenceError
}
let b = 2;

// 블록 스코프 비교
for (var i = 0; i < 3; i++) {}
console.log(i); // 3 — var는 블록 밖으로 새어 나간다

for (let j = 0; j < 3; j++) {}
console.log(typeof j); // undefined

const user = { name: 'mone' };
user.name = 'nakwon'; // const는 재할당만 막고, 객체 내부 변경은 가능
console.log(user.name);
