const wait = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms));

function fetchUser(id) {
  return wait(100, { id, name: 'mone' });
}
function fetchPosts(user) {
  if (!user) return Promise.reject(new Error('유저 없음'));
  return wait(100, [{ title: 'Promise 공부' }]);
}

fetchUser(1)
  .then((user) => fetchPosts(user)) // then에서 Promise를 반환하면 체이닝된다
  .then((posts) => console.log(posts[0].title))
  .catch((err) => console.error('에러:', err.message)) // 체인 어디서든 난 에러를 받는다
  .finally(() => console.log('로딩 종료'));

// Promise 상태: pending → fulfilled | rejected (한 번 정해지면 바뀌지 않음)
const p = new Promise((resolve, reject) => {
  resolve('첫 번째');
  reject(new Error('무시됨'));
});
p.then(console.log);
