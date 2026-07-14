interface Storage<T> {
  get(key: string): T | undefined;
  set(key: string, value: T): void;
}

abstract class BaseStorage<T> implements Storage<T> {
  protected abstract readonly prefix: string;

  abstract get(key: string): T | undefined;
  abstract set(key: string, value: T): void;

  protected key(k: string) {
    return `${this.prefix}:${k}`;
  }
}

class MemoryStorage<T> extends BaseStorage<T> {
  protected readonly prefix = 'mem';
  private store = new Map<string, T>();

  get(key: string) {
    return this.store.get(this.key(key));
  }

  set(key: string, value: T) {
    this.store.set(this.key(key), value);
  }
}

const s = new MemoryStorage<number>();
s.set('count', 1);
console.log(s.get('count'));
// s.store; // 에러: private
