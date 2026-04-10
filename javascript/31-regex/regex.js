const email = /^[\w.+-]+@[\w-]+\.[\w.]+$/;
console.log(email.test('feelslikemmmm@gmail.com')); // true
console.log(email.test('wrong@')); // false

// 휴대폰 번호 하이픈 넣기
const formatPhone = (s) => s.replace(/^(\d{3})(\d{3,4})(\d{4})$/, '$1-$2-$3');
console.log(formatPhone('01012345678')); // 010-1234-5678

// 이름 있는 그룹
const date = '2026-03-15'.match(/(?<y>\d{4})-(?<m>\d{2})-(?<d>\d{2})/);
console.log(date.groups.m); // 03

// matchAll로 전부 찾기
const text = '#react #typescript #next';
console.log([...text.matchAll(/#(\w+)/g)].map((m) => m[1]));
