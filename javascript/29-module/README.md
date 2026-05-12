# ES 모듈과 CommonJS 차이

## ESM vs CommonJS
| | ESM | CommonJS |
| --- | --- | --- |
| 문법 | import / export | require / module.exports |
| 로딩 | 정적 분석, 비동기 | 동적, 동기 |
| 트리 셰이킹 | 가능 | 어려움 |

## named vs default
named export는 이름이 고정돼서 리팩터링과 자동 import에 유리하다. 팀 컨벤션으로 named를 기본으로 쓰는 편.
