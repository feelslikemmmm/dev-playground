# this 바인딩 4가지 규칙

## this 결정 규칙
1. `new`로 호출 → 새 인스턴스
2. `call/apply/bind` → 지정한한 객체
3. 메서드로 호출 → 점 앞 객체
4. 일반 호출 → 전역 객체 (strict 모드면 `undefined`)
