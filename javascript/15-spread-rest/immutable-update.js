const state = {
  user: { name: 'mone', settings: { theme: 'light' } },
  todos: [{ id: 1, done: false }],
};

// 중첩 객체 불변 업데이트
const next = {
  ...state,
  user: { ...state.user, settings: { ...state.user.settings, theme: 'dark' } },
  todos: state.todos.map((t) => (t.id === 1 ? { ...t, done: true } : t)),
};

console.log(state.user.settings.theme, next.user.settings.theme); // light dark
