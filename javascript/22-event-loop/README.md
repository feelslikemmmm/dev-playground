# 이벤트 루프와 태스크 큐

## 구성 요소
- 콜 스택: 실행 중인 함수
- Web API / Node API: 타이머, 네트워크 등 비동기 작업 처리
- 태스크 큐(매크로): setTimeout, setInterval, I/O
- 마이크로태스크 큐: Promise, queueMicrotask, MutationObserver

## 실행 순서
동기 코드 → 마이크로태스크 전부 → 매크로태스크 1개 → 마이크로태스크 전부 → ...

## setTimeout(fn, 0)
0ms라도 즉시 실행되지 않는다. 콜 스택과 마이크로태스크가 다 비워진 뒤에 실행된다.
