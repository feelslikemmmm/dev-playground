interface A {
  value: string;
}

// interface는 호환되지 않는 확장을 에러로 알려준다
// interface B extends A { value: number } // 에러

// type의 교차는 never가 되어 조용히 문제가 숨는다
type C = A & { value: number };
type V = C['value']; // never

const check: V extends never ? true : false = true;
console.log(check);
