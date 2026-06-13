import type { HTMLAttributes } from 'react';
import { cn } from '../../utils/cn';

type PanelProps = HTMLAttributes<HTMLDivElement>;

export function Panel({ className, children, ...props }: PanelProps) {
  return (
    <div
      className={cn(
        'rounded-lg border border-white/10 bg-slate-950/75 shadow-panel backdrop-blur-xl',
        'ring-1 ring-white/[0.03]',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
