// noUncheckedIndexedAccess가 켜져 있으면
const list = ['a', 'b'];
const first = list[0]; // string | undefined

console.log(first?.toUpperCase());

const map: Record<string, number> = {};
const v = map['missing']; // number | undefined
console.log(v ?? 0);
