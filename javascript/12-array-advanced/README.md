# flatMap·some·every·find

## some / every
조건을 만족하는 순간(또는 불만족하는 순간) 순회를 멈춘다. forEach로 플래그를 쓰는 것보다 의도가 명확.

## find vs filter
하나만 필요하면 `find`. 못 찾으면 `undefined`라서 옵셔널 체이닝과 같이 쓴다.
