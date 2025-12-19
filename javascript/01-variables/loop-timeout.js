// var vs let — 반복문과 비동기 콜백
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log('var', i), 0); // 3, 3, 3
}

for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log('let', j), 0); // 0, 1, 2
}
