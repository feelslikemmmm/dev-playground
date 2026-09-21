# useMutation과 낙관적 업데이트

## useMutation
생성·수정·삭제 요청. 성공 후 관련 쿼리를 `invalidateQueries`로 다시 불러온다다.

## 낙관적 업데이트 순서
1. `cancelQueries`로 진행 중인 요청 취소
2. 이전 데이터 백업
3. 캐시를 미리 수정
4. 실패하면 백업으로 롤백
5. 끝나면 invalidate로 서버와 동기화
