type Size = 'sm' | 'md' | 'lg';
type Color = 'primary' | 'gray';

// 조합 생성
type ClassName = `btn-${Size}-${Color}`; // 6가지

// CSS 단위
type CssLength = `${number}px` | `${number}rem` | 'auto';

// 이벤트 이름
type Model = 'user' | 'post';
type EventName = `${Model}:${'created' | 'deleted'}`;

const cls: ClassName = 'btn-md-primary';
const width: CssLength = '12px';
const evt: EventName = 'post:created';

// 내장 문자열 유틸리티
type Upper = Uppercase<'hello'>; // 'HELLO'
type Handler = `on${Capitalize<'click'>}`; // 'onClick'

const u: Upper = 'HELLO';
const h: Handler = 'onClick';
console.log(cls, width, evt, u, h);
