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
