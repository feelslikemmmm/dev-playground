'use strict';

const config = Object.freeze({
  api: 'https://api.example.com',
  retry: { count: 3 },
});

try {
  config.api = 'changed';
} catch (e) {
  console.log(e.name); // TypeError
}

// freeze는 얕다
config.retry.count = 10;
console.log(config.retry.count); // 10

// 깊은 freeze
function deepFreeze(obj) {
  Object.values(obj).forEach((v) => {
    if (typeof v === 'object' && v !== null) deepFreeze(v);
  });
  return Object.freeze(obj);
}

const frozen = deepFreeze({ a: { b: 1 } });
console.log(Object.isFrozen(frozen.a)); // true
