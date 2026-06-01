# unknown과 any 차이

## any vs unknown
| | any | unknown |
| --- | --- | --- |
| 아무 값 할당 | O | O |
| 바로 사용 | O (위험) | X (좁혀야 함) |
| 다른 타입에 할당 | O | X |

## 원칙
모를 때는 `unknown`. `any`는 마이그레이션 중이거나 정말 불가피할 때만.

## noImplicitAny
암묵적 any를 에러로 만든다. strict 모드에 포함.
