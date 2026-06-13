import type { FeaturedTrace, TracePhase } from '../../data/types';
import { cn } from '../../utils/cn';

const phaseStyles = {
  search: 'bg-sky-400',
  read: 'bg-violet-400',
  extract: 'bg-cyan-300',
  verify: 'bg-emerald-400',
  backtrack: 'bg-red-400',
  synthesize: 'bg-amber-300',
};

const phaseStroke = {
  search: '#38bdf8',
  read: '#a78bfa',
  extract: '#67e8f9',
  verify: '#34d399',
  backtrack: '#f87171',
  synthesize: '#fbbf24',
};

const compositionShares: Record<string, [number, number, number, number, number]> = {
  'trace-1-shire-chronicle': [12, 42, 18, 16, 12],
  'trace-2-entwash-parcel': [13, 35, 16, 20, 16],
  'trace-3-bywater-count': [14, 38, 18, 20, 10],
};

type TraceTimelineProps = {
  trace: FeaturedTrace;
};

function phasesFor(trace: FeaturedTrace): TracePhase[] {
  const finalCorrect = trace.answerKey.status === 'correct';
  const shares = compositionShares[trace.id] ?? compositionShares['trace-2-entwash-parcel'];
  let cursor = 0;

  const templates: Array<Omit<TracePhase, 'start' | 'end'> & { share: number }> = [
    {
      label: 'Decompose',
      kind: 'search',
      share: shares[0],
      summary: 'Translate the prompt into searchable clue families and candidate constraints.',
    },
    {
      label: 'Explore',
      kind: 'read',
      share: shares[1],
      summary: 'Fan out across plausible interpretations, source types, and near-miss candidates.',
    },
    {
      label: 'Backtrack',
      kind: 'backtrack',
      share: shares[2],
      summary: 'Reject strong-looking branches that fail one or more required clues.',
    },
    {
      label: 'Verify',
      kind: 'verify',
      share: shares[3],
      summary: 'Cross-check the surviving chain against source evidence and clue constraints.',
    },
    {
      label: finalCorrect ? 'Answer' : 'Misselect',
      kind: 'synthesize',
      share: shares[4],
      summary: finalCorrect
        ? `Select ${trace.answerKey.correctAnswer}, matching the answer key.`
        : `Select ${trace.answerKey.modelConvergedAnswer}, which the answer key marks as wrong.`,
    },
  ];

  return templates.map((phase) => {
    const start = cursor;
    cursor += phase.share;
    const { share: _share, ...rest } = phase;
    return { ...rest, start, end: cursor };
  });
}

export function TraceTimeline({ trace }: TraceTimelineProps) {
  const phases = phasesFor(trace);
  const durationLabel = trace.metricStrip.duration.replace(/\s+\d+s$/, '');
  const radius = 78;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className="rounded-lg border border-white/10 bg-slate-950/75 p-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white">Thinking Composition</h3>
          <p className="mt-1 text-sm text-slate-400">
            Approximate composition based on the substituted trace; categories are shares, not a sequential event log.
          </p>
        </div>
        <div className="font-mono text-sm text-slate-300 tabular-nums">{durationLabel}</div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[300px_minmax(0,1fr)] lg:items-center">
        <div className="relative mx-auto h-[260px] w-[260px]">
          <svg viewBox="0 0 220 220" className="h-full w-full -rotate-90" role="img" aria-label="Thinking composition pie chart">
            <circle cx="110" cy="110" r={radius} fill="none" stroke="rgba(148, 163, 184, 0.14)" strokeWidth="30" />
            {phases.map((phase) => {
              const share = phase.end - phase.start;
              const dash = (share / 100) * circumference;
              const dashOffset = -offset;
              offset += dash;

              return (
                <circle
                  key={phase.label}
                  cx="110"
                  cy="110"
                  r={radius}
                  fill="none"
                  stroke={phaseStroke[phase.kind]}
                  strokeWidth="30"
                  strokeDasharray={`${dash} ${circumference - dash}`}
                  strokeDashoffset={dashOffset}
                  strokeLinecap="butt"
                />
              );
            })}
          </svg>
          <div className="pointer-events-none absolute inset-0 grid place-items-center">
            <div className="text-center">
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Total</div>
              <div className="mt-1 font-mono text-3xl font-semibold text-white">{durationLabel}</div>
            </div>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {phases.map((phase) => (
            <div key={phase.label} className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className={cn('h-2.5 w-2.5 rounded-full', phaseStyles[phase.kind])} />
                  <span className="text-sm font-semibold text-white">{phase.label}</span>
                </div>
                <div className="font-mono text-sm font-semibold text-slate-200 tabular-nums">{phase.end - phase.start}%</div>
              </div>
              <p className="mt-2 text-xs leading-5 text-slate-400">{phase.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
