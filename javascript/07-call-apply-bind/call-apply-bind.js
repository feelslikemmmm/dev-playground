function introduce(greeting, punctuation) {
  return `${greeting}, ${this.name}${punctuation}`;
}

const me = { name: '낙원' };

// call: 인자를 하나씩
console.log(introduce.call(me, '안녕', '!'));

// apply: 인자를 배열로
console.log(introduce.apply(me, ['반가워', '~']));

// bind: this가 고정된 새 함수를 반환 (즉시 실행 X)
const sayHi = introduce.bind(me, 'Hi');
console.log(sayHi('.'));

// apply 활용: 배열의 최댓값 (요즘은 스프레드 사용)
const nums = [3, 9, 2];
console.log(Math.max.apply(null, nums), Math.max(...nums));
