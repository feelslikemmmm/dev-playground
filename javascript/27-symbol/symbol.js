// Symbol은 항상 유일한 값
const a = Symbol('id');
const b = Symbol('id');
console.log(a === b); // false

// 객체 키로 쓰면 다른 키와 충돌하지 않고 for...in, JSON에도 안 나온다
const META = Symbol('meta');
const post = { title: '심볼 공부', [META]: { draft: true } };
console.log(Object.keys(post)); // ['title']
console.log(JSON.stringify(post)); // {"title":"심볼 공부"}
console.log(post[META].draft); // true

// 전역 심볼 레지스트리
console.log(Symbol.for('app') === Symbol.for('app')); // true
