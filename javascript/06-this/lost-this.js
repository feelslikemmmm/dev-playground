const button = {
  label: '저장',
  click() {
    return `${this?.label} 클릭`;
  },
};

const handler = button.click;
console.log(handler()); // undefined 클릭 — this를 잃어버림

const bound = button.click.bind(button);
console.log(bound()); // 저장 클릭
