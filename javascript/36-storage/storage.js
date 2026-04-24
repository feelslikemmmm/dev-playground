// localStorage: 브라우저를 닫아도 유지, 도메인 단위, 약 5MB
export const storage = {
  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback; // 사파리 프라이빗 모드 등에서 에러가 날 수 있다
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn('저장 실패', e);
    }
  },
  remove(key) {
    localStorage.removeItem(key);
  },
};

storage.set('recent-search', ['react', 'zustand']);
console.log(storage.get('recent-search', []));
