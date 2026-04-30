const list = document.querySelector('#list');
const sentinel = document.querySelector('#sentinel');
let page = 1;
let loading = false;

async function loadMore() {
  if (loading) return;
  loading = true;
  const items = await fakeFetch(page++);
  items.forEach((text) => {
    const li = document.createElement('li');
    li.textContent = text;
    list.append(li);
  });
  loading = false;
}

const observer = new IntersectionObserver(
  (entries) => {
    if (entries[0].isIntersecting) loadMore();
  },
  { rootMargin: '200px' }, // 바닥에 닿기 200px 전에 미리 로드
);
observer.observe(sentinel);

function fakeFetch(p) {
  return new Promise((r) => setTimeout(() => r(Array.from({ length: 10 }, (_, i) => `아이템 ${(p - 1) * 10 + i + 1}`)), 300));
}
