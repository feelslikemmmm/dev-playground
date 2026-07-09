// 구조가 같은 타입(number)을 구분하기
type Brand<T, B extends string> = T & { readonly __brand: B };

type UserId = Brand<number, 'UserId'>;
type ProductId = Brand<number, 'ProductId'>;

const UserId = (n: number) => n as UserId;
const ProductId = (n: number) => n as ProductId;

function getUser(id: UserId) {
  return { id, name: 'mone' };
}

const uid = UserId(1);
const pid = ProductId(1);

getUser(uid);
// getUser(pid); // 에러: ProductId는 UserId가 아니다
// getUser(1); // 에러
console.log(pid);
