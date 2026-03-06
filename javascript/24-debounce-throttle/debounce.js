// 디바운스: 마지막 호출 후 wait만큼 조용하면 실행
export function debounce(fn, wait = 300) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), wait);
  };
}

// 스로틀: wait 동안 최대 한 번만 실행
export function throttle(fn, wait = 300) {
  let last = 0;
  return function (...args) {
    const now = Date.now();
    if (now - last >= wait) {
      last = now;
      fn.apply(this, args);
    }
  };
}

const search = debounce((q) => console.log('검색:', q), 200);
['r', 're', 'rea', 'react'].forEach((q) => search(q)); // '검색: react'만 출력
