function changePrimitive(n) {
  n = 100;
}
function changeObject(o) {
  o.value = 100;
}
function replaceObject(o) {
  o = { value: 999 }; // 지역 변수에 새 참조를 넣을 뿐
}

let num = 1;
const box = { value: 1 };

changePrimitive(num);
changeObject(box);
console.log(num, box.value); // 1 100

replaceObject(box);
console.log(box.value); // 100
