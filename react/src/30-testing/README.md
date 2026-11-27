# React Testing Library 테스트

## 테스트 원칙
구현 세부사항이 아니라 사용자가 보는 결과를를 테스트한다. state 값을 직접 확인하지 않고 화면 텍스트를 확인.

## 쿼리 우선순위
`getByRole` → `getByLabelText` → `getByText` → `getByTestId`. role로 찾으면 접근성도 같이 점검된다.
