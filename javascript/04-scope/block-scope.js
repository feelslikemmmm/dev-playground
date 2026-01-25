function check(flag) {
  if (flag) {
    const message = '블록 안';
    var legacy = 'var는 함수 스코프';
    console.log(message);
  }
  console.log(legacy); // flag가 false면 undefined
  // console.log(message); // ReferenceError
}

check(true);
check(false);
