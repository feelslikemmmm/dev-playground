class Shape {
  #id; // private 필드
  static count = 0;

  constructor(name) {
    this.name = name;
    this.#id = ++Shape.count;
  }

  area() {
    throw new Error('하위 클래스에서 구현해야 함');
  }

  describe() {
    return `#${this.#id} ${this.name}: ${this.area().toFixed(2)}`;
  }
}

class Circle extends Shape {
  constructor(r) {
    super('원');
    this.r = r;
  }

  area() {
    return Math.PI * this.r ** 2;
  }
}

class Rect extends Shape {
  constructor(w, h) {
    super('사각형');
    this.w = w;
    this.h = h;
  }

  area() {
    return this.w * this.h;
  }
}

[new Circle(2), new Rect(3, 4)].forEach((s) => console.log(s.describe()));
