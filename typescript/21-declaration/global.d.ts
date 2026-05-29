// 전역 타입 확장
declare global {
  interface Window {
    // 네이티브 앱이 주입하는 브릿지 객체
    nativeBridge?: {
      postMessage: (message: string) => void;
    };
  }
}

// 타입이 없는 모듈 선언
declare module '*.svg' {
  const src: string;
  export default src;
}

// 환경 변수 타입
declare namespace NodeJS {
  interface ProcessEnv {
    readonly API_URL: string;
    readonly NODE_ENV: 'development' | 'production' | 'test';
  }
}

export {};
