# var·let·const와 호이스팅

## 정리
- `var`: 함수 스코프, 중복 선언 가능, 선언 전 접근 시 `undefined`
- `let`: 블록 스코프, 재할당 가능
- `const`: 블록 스코프, 재할당 불가 (참조 대상 내부는 변경 가능)

## TDZ
`let`, `const`도 호이스팅은 된다. 다만 선언문을 만나기 전까지는 초기화되지 않은 상태(TDZ)라서 접근하면 `ReferenceError`가 난다.
