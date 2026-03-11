import { useRef, useState, type FormEvent } from 'react';

export default function SignupForm() {
  // 제어 컴포넌트: 값이 state에 있다 (실시간 검증에 유리)
  const [email, setEmail] = useState('');
  const emailError = email && !email.includes('@') ? '이메일 형식이 아닙니다' : '';

  // 비제어 컴포넌트: 값이 DOM에 있다 (제출 시에만 필요할 때)
  const nicknameRef = useRef<HTMLInputElement>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    console.log({ email, nickname: nicknameRef.current?.value, agree: form.get('agree') });
  };

  return (
    <form onSubmit={onSubmit}>
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="이메일" />
      {emailError && <p role="alert">{emailError}</p>}
      <input ref={nicknameRef} defaultValue="" placeholder="닉네임" />
      <label>
        <input type="checkbox" name="agree" /> 약관 동의
      </label>
      <button disabled={!!emailError}>가입</button>
    </form>
  );
}
