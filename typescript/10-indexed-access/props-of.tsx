// 다른 컴포넌트 props의 일부 타입만 가져오기
type ButtonProps = {
  size: 'sm' | 'md' | 'lg';
  variant: 'primary' | 'ghost';
  onClick: () => void;
};

type IconButtonProps = {
  icon: string;
  size: ButtonProps['size'];
};

const props: IconButtonProps = { icon: 'heart', size: 'sm' };
console.log(props);
