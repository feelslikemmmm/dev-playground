function Animal(name) {
  this.name = name;
}

// 메서드는 prototype에 두면 모든 인스턴스가 공유한다
Animal.prototype.speak = function () {
  return `${this.name}이(가) 소리를 낸다`;
};

const dog = new Animal('초코');
console.log(dog.speak());

// 프로토타입 체인: dog → Animal.prototype → Object.prototype → null
console.log(Object.getPrototypeOf(dog) === Animal.prototype); // true
console.log(Object.getPrototypeOf(Animal.prototype) === Object.prototype); // true
console.log(dog.hasOwnProperty('name')); // true
console.log(dog.hasOwnProperty('speak')); // false — 체인에서 찾음
