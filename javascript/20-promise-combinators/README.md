# Promise.all·allSettled·race·any

## 언제 무엇을
| 메서드 | 용도 |
| --- | --- |
| all | 여러 API를 병렬 호출하고 모두 필요할 때 |
| allSettled | 일부 실패해도 나머지 결과를 써야 할 때 |
| race | 타임아웃 구현 |
| any | 여러 서버 중 가장 빠른 응답 |

## 순차 vs 병렬
서로 의존하지 않는 요청을 `await` 연달아 쓰면 불필요하게 느려진다. `Promise.all`로 병렬 처리.
