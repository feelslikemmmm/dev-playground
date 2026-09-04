# fetch 캐싱과 revalidate

## 캐시 옵션
- `cache: 'force-cache'`: 캐시 사용
- `cache: 'no-store'`: 매번 요청
- `next.revalidate`: N초 후 백그라운드 재검증
- `next.tags`: 태그 기반 무효화

## 버전 차이
Next 14까지는 fetch 기본값이 캐시였고, 15부터 no-store로 바뀌었다. 예전 글을 볼 때 주의.

## 무효화
데이터를 바꾼 뒤 `revalidateTag('rates')`나 `revalidatePath('/')`로 캐시를 지운다.
