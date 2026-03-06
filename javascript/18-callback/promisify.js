import { promisify } from 'node:util';

function legacyRead(path, cb) {
  setTimeout(() => cb(null, `${path} 내용`), 50);
}

// 직접 구현한 promisify
const myPromisify =
  (fn) =>
  (...args) =>
    new Promise((resolve, reject) =>
      fn(...args, (err, data) => (err ? reject(err) : resolve(data))),
    );

const read1 = myPromisify(legacyRead);
const read2 = promisify(legacyRead);
console.log(await read1('a.txt'), await read2('b.txt'));
