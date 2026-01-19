// 함수 타입 표현
type Formatter = (value: number) => string;

const won: Formatter = (v) => `${v.toLocaleString()}원`;

// 선택적 매개변수와 기본값
function greet(name: string, greeting = '안녕'): string {
  return `${greeting}, ${name}`;
}

// 오버로드: 입력 타입에 따라 반환 타입이 달라질 때
function parse(input: string): number;
function parse(input: number): string;
function parse(input: string | number): number | string {
  return typeof input === 'string' ? Number(input) : String(input);
}

const n = parse('42'); // number
const s = parse(42); // string

// 콜백 타입
function fetchData(onDone: (data: string[], error?: Error) => void) {
  onDone(['a', 'b']);
}

console.log(won(5000), greet('mone'), n + 1, s.length);
fetchData((data) => console.log(data));
