# 커서 기반 페이지네이션

## offset vs cursor
- offset(`skip=40`): 구현이 쉽지만 뒤로 갈수록 느리고, 중간에 글이 추가되면 중복·누락
- cursor(`id < 123`): 무한 스크롤에 적합, 항상 빠름

## limit + 1
하나 더 가져와서 다음 페이지가 있는지 판단하면 count 쿼리를 따로 안 해도 된다.

## 프론트와 연결
응답의 `nextCursor`를 TanStack Query `getNextPageParam`에 그대로 쓴다.
