import { useState } from 'react';

export default function BatchUpdate() {
  const [count, setCount] = useState(0);

  const addThreeWrong = () => {
    // 같은 렌더의 count(0)를 세 번 참조 → 결과는 1
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  };

  const addThree = () => {
    // 함수형 업데이트: 이전 상태를 받아서 계산 → 결과는 3
    setCount((c) => c + 1);
    setCount((c) => c + 1);
    setCount((c) => c + 1);
  };

  return (
    <div>
      <p>{count}</p>
      <button onClick={addThreeWrong}>+3 (틀린 방법)</button>
      <button onClick={addThree}>+3</button>
    </div>
  );
}
