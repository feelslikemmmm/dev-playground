type PaymentMethod = 'card' | 'kakaopay' | 'naverpay';

function assertNever(value: never): never {
  throw new Error(`처리하지 않은 값: ${value}`);
}

function getFee(method: PaymentMethod) {
  switch (method) {
    case 'card':
      return 0.03;
    case 'kakaopay':
      return 0.025;
    case 'naverpay':
      return 0.025;
    default:
      // 새 결제 수단이 추가되면 여기서 컴파일 에러가 난다
      return assertNever(method);
  }
}

console.log(getFee('card'));
