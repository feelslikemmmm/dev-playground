# interface와 type 비교

## 차이
| | interface | type |
| --- | --- | --- |
| 객체 정의 | O | O |
| 유니온·튜플 | X | O |
| 확장 | extends | & (교차) |
| 선언 병합 | O | X |

## 팀 컨벤션
객체·props는 interface, 유니온이나 유틸리티 조합은 type으로 나눠 쓰는 편.

## 선언 병합 활용
라이브러리 타입 확장(예: styled-components의 DefaultTheme)에 쓴다.
