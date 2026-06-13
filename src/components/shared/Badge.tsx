import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

type BadgeTone = 'violet' | 'blue' | 'green' | 'amber' | 'red' | 'muted';

const tones: Record<BadgeTone, string> = {
  violet: 'border-violet-400/30 bg-violet-500/10 text-violet-200',
  blue: 'border-sky-400/30 bg-sky-500/10 text-sky-200',
  green: 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200',
  amber: 'border-amber-400/30 bg-amber-500/10 text-amber-200',
  red: 'border-red-400/30 bg-red-500/10 text-red-200',
  muted: 'border-slate-500/25 bg-slate-500/10 text-slate-300',
};

type BadgeProps = {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
};

export function Badge({ children, tone = 'violet', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.08em]',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
