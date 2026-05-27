# 판별 유니온

## 왜 쓰나
`{ loading: boolean; data?: T; error?: Error }`처럼 만들면 "loading인데 data도 있는" 불가능한 상태가가 표현된다. 판별 유니온은 불가능한 상태를 타입에서 없앤다.

## 판별 프로퍼티
모든 멤버가 가진 리터럴 타입 프로퍼티(`status`, `type`, `kind`).
