# 이터러블 프로토콜

## 이터러블 프로토콜
`[Symbol.iterator]()` 메서드가 이터레이터를 반환하면 이터러블이다.

## 이터레이터 프로토콜
`next()`가 `{ value, done }`을 반환하는 객체.

## 이터러블인 것
Array, String, Map, Set, arguments, NodeList. 일반 객체는 아니다.
