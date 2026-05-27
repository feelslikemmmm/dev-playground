// 천 단위 콤마 (정규식 vs Intl)
const withComma = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
console.log(withComma(1234567)); // 1,234,567
console.log(new Intl.NumberFormat('ko-KR').format(1234567)); // 1,234,567
