// typeof
function pad(value: string | number) {
  return typeof value === 'number' ? `${value}px` : value;
}

// instanceof
function getMessage(error: unknown) {
  if (error instanceof Error) return error.message;
  return String(error);
}

// in
type Cat = { meow: () => void };
type Dog = { bark: () => void };
function speak(animal: Cat | Dog) {
  if ('meow' in animal) animal.meow();
  else animal.bark();
}

// 사용자 정의 타입 가드
interface User {
  id: number;
  name: string;
}

function isUser(value: unknown): value is User {
  return typeof value === 'object' && value !== null && 'id' in value && 'name' in value;
}

const data: unknown = JSON.parse('{"id":1,"name":"mone"}');
if (isUser(data)) console.log(data.name); // 여기서는 User

console.log(pad(8), getMessage(new Error('x')));
speak({ meow: () => console.log('야옹') });
