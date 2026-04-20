// 공통 판별 프로퍼티(status)로 상태별 데이터를 정확히 표현
type RequestState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: Error };

function render(state: RequestState<string[]>) {
  switch (state.status) {
    case 'idle':
      return '대기 중';
    case 'loading':
      return '불러오는 중...';
    case 'success':
      return state.data.join(', '); // data 접근 가능
    case 'error':
      return `에러: ${state.error.message}`; // error 접근 가능
  }
}

console.log(render({ status: 'success', data: ['a', 'b'] }));
console.log(render({ status: 'error', error: new Error('timeout') }));
