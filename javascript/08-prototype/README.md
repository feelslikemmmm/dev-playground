# 프로토타입 체인

## 프로토타입 체인
객체에서 프로퍼티를 못 찾으면 `[[Prototype]]`을 따라 올라가며 찾는다.

## __proto__ vs prototype
- `prototype`: 생성자 함수가 가진 프로퍼티. 인스턴스의 부모가 될 객체
- `__proto__` (`Object.getPrototypeOf`): 인스턴스가 실제로 가리키는 부모
