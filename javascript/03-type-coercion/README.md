# 암묵적 타입 변환과 동등 비교

## 원칙
비교는 항상 `===`를 쓴다. `== null`로 null과 undefined를 한 번에 거르는 경우만 예외로 허용.

## falsy 값
`false, 0, -0, 0n, '', null, undefined, NaN` — 나머지는 전부 truthy (`'0'`, `[]`, `{}`도 truthy)
