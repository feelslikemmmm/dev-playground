const base = {
  greet() {
    return `hello ${this.name}`;
  },
};

// Object.create로 프로토타입을 직접 지정
const child = Object.create(base);
child.name = 'mone';
console.log(child.greet());

// 프로토타입이 없는 순수 객체 (딕셔너리 용도)
const dict = Object.create(null);
dict.key = 'value';
console.log('toString' in dict); // false
