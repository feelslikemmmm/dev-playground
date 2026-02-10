# 얕은 복사와 깊은 복사

## 얕은 복사 방법
스프레드, `Object.assign`, `Array.from`, `slice`

## 깊은 복사 방법
- `structuredClone`: 대부분의 내장 타입 지원, 함수는 복사 불가
- `JSON.parse(JSON.stringify())`: Date·undefined·함수가 깨짐
