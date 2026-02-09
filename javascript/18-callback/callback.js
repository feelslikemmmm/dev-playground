// 콜백 지옥 예시: 순서가 중요한 비동기 작업
function getUser(id, cb) {
  setTimeout(() => cb(null, { id, name: 'mone' }), 100);
}
function getPosts(userId, cb) {
  setTimeout(() => cb(null, [{ id: 1, userId }]), 100);
}
function getComments(postId, cb) {
  setTimeout(() => cb(null, ['좋아요', '잘 봤어요']), 100);
}

getUser(1, (err, user) => {
  if (err) return console.error(err);
  getPosts(user.id, (err, posts) => {
    if (err) return console.error(err);
    getComments(posts[0].id, (err, comments) => {
      if (err) return console.error(err);
      console.log(user.name, comments);
    });
  });
});
