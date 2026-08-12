# TanStack Query 기초

## 서버 상태
서버에서 가져온 데이터는 캐싱, 중복 요청 제거, 백그라운드 갱신이 필요하다. 이걸 직접 useEffect로 짜면 복잡해진다.

## staleTime vs gcTime
- `staleTime`: 이 시간 동안은 데이터를 신선하다고 보고 다시 요청하지 않음
- `gcTime`: 사용되지 않는 캐시를 메모리에서 지우기까지의 시간
