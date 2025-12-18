# 원시 타입과 참조 타입

## 원시 타입 7가지
string, number, bigint, boolean, undefined, null, symbol

## 참조 타입
객체, 배열, 함수 등. 변수에는 값이 아니라 참조가 저장된다.

## 함수 인자로 넘길 때
원시 값은 복사본이 전달되고, 객체는 참조가 전달된다. 그래서 함수 안에서 객체를 수정하면 바깥 객체도 바뀐다.

## 배열 판별
`typeof []`는 `object`라서 배열인지 확인할 때는 `Array.isArray()`를 써야 한다.
