import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import type { FeaturedTrace } from '../../data/types';
import { cn } from '../../utils/cn';

type TraceProfileTabsProps = {
  traces: FeaturedTrace[];
  selectedTraceId: string;
  onSelectTrace: (id: string) => void;
  compact?: boolean;
};

export function TraceProfileTabs({ traces, selectedTraceId, onSelectTrace, compact = false }: TraceProfileTabsProps) {
  return (
    <div className={cn('grid gap-3 md:grid-cols-3', compact && 'md:grid-cols-1 xl:grid-cols-3')} role="tablist" aria-label="Profile selector">
      {traces.map((trace) => {
        const active = trace.id === selectedTraceId;
        const wrong = trace.answerKey.status === 'incorrect';
        const Icon = wrong ? AlertTriangle : CheckCircle2;

        return (
          <button
            key={trace.id}
            type="button"
            role="tab"
            aria-selected={active}
            className={cn(
              'rounded-lg border text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300',
              compact ? 'p-3' : 'p-4',
              active ? 'border-violet-400/45 bg-violet-500/15 shadow-violet' : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.06]',
            )}
            onClick={() => onSelectTrace(trace.id)}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">{trace.shortTitle}</div>
                <div className={cn('mt-1 font-semibold text-white', compact ? 'text-xs leading-4' : 'text-sm')}>
                  {trace.title.replace(`${trace.shortTitle}: `, '')}
                </div>
              </div>
              <span
                className={cn(
                  'inline-flex shrink-0 items-center gap-1 rounded-md border px-2 py-1 text-xs font-semibold',
                  wrong
                    ? 'border-orange-400/30 bg-orange-500/10 text-orange-200'
                    : 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200',
                )}
              >
                <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                {wrong ? 'Wrong' : 'Correct'}
              </span>
            </div>
            <div className="mt-3 font-mono text-sm text-slate-300">{trace.metricStrip.duration}</div>
          </button>
        );
      })}
    </div>
  );
}
