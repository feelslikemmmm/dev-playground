type Status = 'idle' | 'loading' | 'success' | 'error';
type Size = 'sm' | 'md' | 'lg';

function getButtonPadding(size: Size): string {
  switch (size) {
    case 'sm':
      return '4px 8px';
    case 'md':
      return '8px 12px';
    case 'lg':
      return '12px 16px';
  }
}

let status: Status = 'idle';
status = 'loading';
// status = 'done'; // 에러: 허용되지 않은 값

// 유니온 타입은 공통 멤버만 바로 쓸 수 있다
function format(value: string | number) {
  return typeof value === 'number' ? value.toFixed(2) : value.toUpperCase();
}

console.log(getButtonPadding('md'), status, format(3.14159), format('ts'));
