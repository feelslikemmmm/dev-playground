import { useState } from 'react';

function TempInput({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label>
      {label} <input value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

// 두 입력이 같은 값을 공유해야 하므로 상태를 공통 부모로 끌어올린다
export default function TemperatureConverter() {
  const [celsius, setCelsius] = useState('');
  const fahrenheit = celsius === '' ? '' : String(Number(celsius) * 1.8 + 32);

  return (
    <div>
      <TempInput label="섭씨" value={celsius} onChange={setCelsius} />
      <TempInput label="화씨" value={fahrenheit} onChange={(f) => setCelsius(f === '' ? '' : String((Number(f) - 32) / 1.8))} />
    </div>
  );
}
