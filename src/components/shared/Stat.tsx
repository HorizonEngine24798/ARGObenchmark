import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

type StatProps = {
  label: string;
  value: ReactNode;
  detail?: string;
  icon?: ReactNode;
  tone?: 'violet' | 'blue' | 'green' | 'amber' | 'red' | 'muted';
  className?: string;
};

const valueTone = {
  violet: 'text-violet-300',
  blue: 'text-sky-300',
  green: 'text-emerald-300',
  amber: 'text-amber-300',
  red: 'text-red-300',
  muted: 'text-slate-100',
};

export function Stat({ label, value, detail, icon, tone = 'muted', className }: StatProps) {
  return (
    <div className={cn('rounded-lg border border-white/10 bg-white/[0.03] p-4', className)}>
      <div className="flex items-start justify-between gap-3">
        <div className={cn('font-mono text-3xl font-semibold leading-none tabular-nums', valueTone[tone])}>{value}</div>
        {icon ? <div className="text-slate-500">{icon}</div> : null}
      </div>
      <div className="mt-2 text-sm font-medium text-slate-200">{label}</div>
      {detail ? <div className="mt-1 text-xs leading-5 text-slate-400">{detail}</div> : null}
    </div>
  );
}
