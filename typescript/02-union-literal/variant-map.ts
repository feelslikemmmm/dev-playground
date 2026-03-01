type Variant = 'primary' | 'secondary' | 'danger';

// Record로 모든 경우를 빠짐없이 정의 (하나라도 빠지면 에러)
const colorMap: Record<Variant, string> = {
  primary: '#3f5794',
  secondary: '#e8e8e8',
  danger: '#e5484d',
};

console.log(colorMap.primary);
