import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// 조건부 클래스 + 충돌 클래스 정리
export function cn(...inputs: Parameters<typeof clsx>) {
  return twMerge(clsx(inputs));
}

type BadgeProps = { tone?: 'info' | 'danger'; className?: string; children: string };

export function Badge({ tone = 'info', className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex rounded px-2 py-0.5 text-xs font-bold',
        tone === 'info' && 'bg-blue-100 text-blue-900',
        tone === 'danger' && 'bg-red-100 text-red-700',
        className, // 바깥에서 넘긴 클래스가 우선
      )}
    >
      {children}
    </span>
  );
}
