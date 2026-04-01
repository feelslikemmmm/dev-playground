# Partial·Pick·Omit·Record

## 자주 쓰는 것
- `Partial<T>`: 전부 옵셔널
- `Required<T>`: 전부 필수
- `Pick<T, K>` / `Omit<T, K>`: 필드 선택 / 제외
- `Record<K, V>`: 키-값 매핑

## API 타입 설계
서버 모델 하나에서 생성·수정·목록용 타입을 파생시키면 모델이 바뀔 때 함께 따라온다.
