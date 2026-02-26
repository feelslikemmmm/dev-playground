const theme = {
  colors: { primary: '#3f5794', gray: '#878788' },
  spacing: { sm: 4, md: 8, lg: 16 },
};

// typeof: 값에서 타입을 뽑는다
type Theme = typeof theme;

// keyof: 객체 타입의 키 유니온
type ColorKey = keyof Theme['colors']; // 'primary' | 'gray'
type SpacingKey = keyof typeof theme.spacing; // 'sm' | 'md' | 'lg'

function color(key: ColorKey) {
  return theme.colors[key];
}

function space(key: SpacingKey) {
  return `${theme.spacing[key]}px`;
}

console.log(color('primary'), space('md'));
