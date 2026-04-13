const money = {
  amount: 5000,
  [Symbol.toPrimitive](hint) {
    return hint === 'number' ? this.amount : `${this.amount.toLocaleString()}원`;
  },
};

console.log(+money); // 5000
console.log(`${money}`); // 5,000원
