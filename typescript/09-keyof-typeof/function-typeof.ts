function createUser(name: string, age: number) {
  return { name, age, createdAt: new Date() };
}

type User = ReturnType<typeof createUser>;
type CreateUserParams = Parameters<typeof createUser>; // [string, number]

const u: User = createUser('mone', 30);
const params: CreateUserParams = ['a', 1];
console.log(u, params);
