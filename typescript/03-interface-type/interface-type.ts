// interface: 객체 구조 정의, 확장(extends)과 선언 병합 가능
interface User {
  id: number;
  name: string;
}

interface Admin extends User {
  permissions: string[];
}

// type: 유니온, 튜플, 매핑 타입 등 모든 타입에 별칭
type ID = number | string;
type Point = { x: number; y: number };
type Point3D = Point & { z: number }; // 교차 타입으로 확장

// 선언 병합: 같은 이름의 interface는 합쳐진다
interface Window {
  myAppVersion?: string;
}

const admin: Admin = { id: 1, name: 'mone', permissions: ['write'] };
const p: Point3D = { x: 1, y: 2, z: 3 };
const id: ID = 'abc';
console.log(admin, p, id);
