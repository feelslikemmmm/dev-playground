const list = document.querySelector('#todo-list');
const form = document.querySelector('#todo-form');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = new FormData(form).get('title').trim();
  if (!title) return;

  const li = document.createElement('li');
  li.textContent = title; // innerHTML 대신 textContent
  const del = document.createElement('button');
  del.textContent = '삭제';
  del.dataset.action = 'delete';
  li.append(del);
  list.append(li);
  form.reset();
});

// 이벤트 위임: 부모 하나에만 리스너
list.addEventListener('click', (e) => {
  if (e.target.dataset.action === 'delete') e.target.closest('li').remove();
});
