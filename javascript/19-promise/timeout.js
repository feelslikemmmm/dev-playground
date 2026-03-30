// Promise에 타임아웃 걸기
export function withTimeout(promise, ms) {
  const timeout = new Promise((_, reject) =>
    setTimeout(() => reject(new Error(`${ms}ms 초과`)), ms),
  );
  return Promise.race([promise, timeout]);
}

const slow = new Promise((r) => setTimeout(() => r('done'), 500));
withTimeout(slow, 100).catch((e) => console.log(e.message)); // 100ms 초과
