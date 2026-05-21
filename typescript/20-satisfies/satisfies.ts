type Route = { path: string; auth?: boolean };

// 타입 주석: 값이 Record<string, Route>로 넓어져서 키 정보가 사라진다
const routesA: Record<string, Route> = {
  home: { path: '/' },
  my: { path: '/my', auth: true },
};
// routesA.notExist; // 에러가 안 남

// satisfies: 타입 검사는 하되 추론된 구체적 타입을 유지
const routes = {
  home: { path: '/' },
  my: { path: '/my', auth: true },
} satisfies Record<string, Route>;

// routes.notExist; // 에러
console.log(routes.my.path, routesA.home);

// as const와 조합
const colors = {
  primary: '#3f5794',
  danger: '#e5484d',
} as const satisfies Record<string, `#${string}`>;

console.log(colors.primary);
