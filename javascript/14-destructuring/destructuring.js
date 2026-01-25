const response = {
  data: { user: { id: 7, name: '낙원', profile: null } },
  status: 200,
};

// 중첩 구조 분해 + 이름 바꾸기 + 기본값
const {
  data: {
    user: { name: userName, profile = { bio: '소개 없음' } },
  },
  status,
} = response;

console.log(userName, status);
console.log(profile); // null — 기본값은 undefined일 때만 적용된다

// 배열 구조 분해 + 스왑
let a = 1;
let b = 2;
[a, b] = [b, a];
console.log(a, b); // 2 1

// 함수 매개변수 구조 분해
function createButton({ label, size = 'md', disabled = false } = {}) {
  return `${label} (${size}${disabled ? ', disabled' : ''})`;
}
console.log(createButton({ label: '저장' }));
