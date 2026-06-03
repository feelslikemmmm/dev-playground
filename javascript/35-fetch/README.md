# fetch와 AbortController

## fetch의 함정
HTTP 에러 상태(4xx, 5xx)에도 Promise는 resolve된다. `res.ok`를 직접 확인해야 한다.

## AbortController
요청 취소. 검색어 입력처럼 이전 요청이 필요 없어질 때나 타임아웃에 쓴다.
