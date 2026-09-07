import 'styled-components';

export const lightTheme = {
  mode: 'light',
  colors: {
    bg: '#ffffff',
    text: '#37383a',
    primary: '#3f5794',
    border: '#e5e5e5',
  },
  spacing: (n: number) => `${n * 4}px`,
} as const;

export const darkTheme = {
  ...lightTheme,
  mode: 'dark',
  colors: { bg: '#18191b', text: '#ededed', primary: '#8fa6e8', border: '#333' },
} as const;

export type AppTheme = {
  mode: string;
  colors: { bg: string; text: string; primary: string; border: string };
  spacing: (n: number) => string;
};

// styled-components의 DefaultTheme에 토큰 타입 연결 (선언 병합)
declare module 'styled-components' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface DefaultTheme extends AppTheme {}
}
