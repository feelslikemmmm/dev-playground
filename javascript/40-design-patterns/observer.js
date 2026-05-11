// 옵저버 패턴: 이벤트 구독/발행
export class EventEmitter {
  #listeners = new Map();

  on(event, fn) {
    if (!this.#listeners.has(event)) this.#listeners.set(event, new Set());
    this.#listeners.get(event).add(fn);
    return () => this.off(event, fn); // 구독 해제 함수 반환
  }

  off(event, fn) {
    this.#listeners.get(event)?.delete(fn);
  }

  emit(event, payload) {
    this.#listeners.get(event)?.forEach((fn) => fn(payload));
  }
}

const bus = new EventEmitter();
const unsubscribe = bus.on('login', (user) => console.log(`${user} 로그인`));
bus.emit('login', 'mone');
unsubscribe();
bus.emit('login', 'nakwon'); // 출력 없음
