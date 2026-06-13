import { CheckCircle2, CircleAlert, XCircle } from 'lucide-react';
import type { BranchOutcome, ModelStatus } from '../../data/types';
import { cn } from '../../utils/cn';

type Tone = 'green' | 'amber' | 'orange' | 'red' | 'blue' | 'violet';

const toneClasses: Record<Tone, string> = {
  green: 'text-emerald-300',
  amber: 'text-amber-300',
  orange: 'text-orange-300',
  red: 'text-red-300',
  blue: 'text-sky-300',
  violet: 'text-violet-300',
};

export function statusTone(status: ModelStatus): Tone {
  if (status === 'completed') return 'green';
  if (status === 'partial') return 'amber';
  return 'red';
}

export function outcomeTone(outcome: BranchOutcome): Tone {
  if (outcome === 'resolved') return 'green';
  if (outcome === 'incorrect') return 'orange';
  if (outcome === 'promising') return 'violet';
  if (outcome === 'dead_end') return 'red';
  return 'blue';
}

type StatusDotProps = {
  label: string;
  tone: Tone;
  className?: string;
};

export function StatusDot({ label, tone, className }: StatusDotProps) {
  const Icon = tone === 'red' ? XCircle : tone === 'amber' || tone === 'orange' ? CircleAlert : CheckCircle2;

  return (
    <span className={cn('inline-flex items-center gap-2 text-xs font-medium', toneClasses[tone], className)}>
      <Icon aria-hidden="true" className="h-3.5 w-3.5" />
      {label}
    </span>
  );
}
