interface FormValues {
  email: string;
  password: string;
  agree: boolean;
}

// 모든 필드에 대한 에러 메시지 타입
type FormErrors<T> = {
  [K in keyof T]?: string;
};

// 모든 필드를 boolean으로 (touched 상태)
type Touched<T> = {
  [K in keyof T]: boolean;
};

// 키 이름 바꾸기 (as)
type Setters<T> = {
  [K in keyof T as `set${Capitalize<string & K>}`]: (value: T[K]) => void;
};

const errors: FormErrors<FormValues> = { email: '이메일 형식이 아닙니다' };
const touched: Touched<FormValues> = { email: true, password: false, agree: false };

const setters: Setters<FormValues> = {
  setEmail: (v) => console.log(v),
  setPassword: (v) => console.log(v),
  setAgree: (v) => console.log(v),
};

console.log(errors, touched, Object.keys(setters));
