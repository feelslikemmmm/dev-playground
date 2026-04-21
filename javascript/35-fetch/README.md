# fetch와 AbortController

## fetch의 함정
HTTP 에러 상태(4xx, 5xx)에도 Promise는 resolve된다. `res.ok`를 직접 확인해야 한다.
