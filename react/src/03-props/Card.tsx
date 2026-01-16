import type { ReactNode } from 'react';

type CardProps = {
  title: string;
  description?: string;
  footer?: ReactNode;
  children: ReactNode;
};

export function Card({ title, description = '', footer, children }: CardProps) {
  return (
    <article style={{ border: '1px solid #ddd', borderRadius: 8, padding: 16 }}>
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      <div>{children}</div>
      {footer && <footer>{footer}</footer>}
    </article>
  );
}

export default function PropsExample() {
  return (
    <Card title="공지" footer={<button>더보기</button>}>
      <p>children으로 내용을 넘긴다</p>
    </Card>
  );
}
