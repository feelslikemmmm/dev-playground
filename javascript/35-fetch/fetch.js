export async function request(url, { timeout = 5000, ...options } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    // fetch는 404, 500이어도 reject하지 않는다
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (e) {
    if (e.name === 'AbortError') throw new Error('요청 시간 초과');
    throw e;
  } finally {
    clearTimeout(timer);
  }
}

const todo = await request('https://jsonplaceholder.typicode.com/todos/1');
console.log(todo.title);
