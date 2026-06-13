import type { DifficultyDimension, FeaturedTrace } from '../../data/types';
import { cn } from '../../utils/cn';

type DifficultyHexProfileProps = {
  trace: FeaturedTrace;
  dimensions: DifficultyDimension[];
  className?: string;
};

const toneStroke = {
  violet: '#a78bfa',
  blue: '#38bdf8',
  green: '#34d399',
  amber: '#fbbf24',
  red: '#fb7185',
};

const toneText = {
  violet: 'text-violet-300',
  blue: 'text-sky-300',
  green: 'text-emerald-300',
  amber: 'text-amber-300',
  red: 'text-red-300',
};

const shortLabels: Record<string, string> = {
  'Ambiguous phrasing': 'Ambiguity',
  'Search actions': 'Search',
  'Candidate leads': 'Leads',
  'False leads': 'False',
  Backtracks: 'Backtrack',
  'Verification moments': 'Checks',
};

function point(index: number, radius: number) {
  const angle = (-90 + index * 60) * (Math.PI / 180);
  const cx = 180;
  const cy = 172;

  return {
    x: cx + Math.cos(angle) * radius,
    y: cy + Math.sin(angle) * radius,
  };
}

function pointsFor(dimensions: DifficultyDimension[], radius: number) {
  return dimensions
    .map((dimension, index) => {
      const scaled = radius * (dimension.visualWeight / 100);
      const position = point(index, scaled);
      return `${position.x.toFixed(1)},${position.y.toFixed(1)}`;
    })
    .join(' ');
}

function ringPoints(radius: number) {
  return Array.from({ length: 6 }, (_, index) => {
    const position = point(index, radius);
    return `${position.x.toFixed(1)},${position.y.toFixed(1)}`;
  }).join(' ');
}

export function DifficultyHexProfile({ trace, dimensions, className }: DifficultyHexProfileProps) {
  const answerWrong = trace.answerKey.status === 'incorrect';

  return (
    <div className={cn('relative overflow-hidden rounded-lg border border-white/10 bg-slate-950/80 p-4', className)}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-300">Difficulty profile</div>
          <h3 className="mt-2 text-lg font-semibold text-white">{trace.shortTitle}</h3>
        </div>
        <span
          className={cn(
            'rounded-md border px-2 py-1 text-xs font-semibold',
            answerWrong
              ? 'border-orange-400/30 bg-orange-500/10 text-orange-200'
              : 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200',
          )}
        >
          {answerWrong ? 'Wrong selected answer' : 'Correct answer'}
        </span>
      </div>

      <svg viewBox="0 0 360 350" className="mt-2 h-auto w-full" role="img" aria-label={`${trace.shortTitle} difficulty hex profile`}>
        <defs>
          <linearGradient id={`hex-fill-${trace.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.34" />
            <stop offset="52%" stopColor="#38bdf8" stopOpacity="0.20" />
            <stop offset="100%" stopColor="#f97316" stopOpacity={answerWrong ? '0.26' : '0.08'} />
          </linearGradient>
          <filter id={`hex-glow-${trace.id}`} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {[32, 64, 96, 128].map((radius) => (
          <polygon key={radius} points={ringPoints(radius)} fill="none" stroke="rgba(148, 163, 184, 0.13)" strokeWidth="1" />
        ))}

        {dimensions.map((dimension, index) => {
          const outer = point(index, 128);
          const label = point(index, 152);
          const anchor = index === 0 || index === 3 ? 'middle' : index < 3 ? 'start' : 'end';

          return (
            <g key={dimension.title}>
              <line x1="180" y1="172" x2={outer.x} y2={outer.y} stroke="rgba(148, 163, 184, 0.16)" strokeWidth="1" />
              <circle cx={outer.x} cy={outer.y} r="2.2" fill={toneStroke[dimension.tone]} opacity="0.9" />
              <text x={label.x} y={label.y} textAnchor={anchor} fill="#cbd5e1" fontSize="10" fontWeight="700">
                {shortLabels[dimension.title] ?? dimension.title}
              </text>
              <text x={label.x} y={label.y + 13} textAnchor={anchor} fill={toneStroke[dimension.tone]} fontSize="12" fontWeight="700">
                {dimension.value}
              </text>
            </g>
          );
        })}

        <polygon
          points={pointsFor(dimensions, 128)}
          fill={`url(#hex-fill-${trace.id})`}
          stroke={answerWrong ? '#fb923c' : '#34d399'}
          strokeWidth="2"
          filter={`url(#hex-glow-${trace.id})`}
        />

        {dimensions.map((dimension, index) => {
          const scaled = point(index, 128 * (dimension.visualWeight / 100));
          return <circle key={`${dimension.title}-point`} cx={scaled.x} cy={scaled.y} r="3.5" fill={toneStroke[dimension.tone]} />;
        })}
      </svg>

      <div className="grid gap-2 sm:grid-cols-2">
        {dimensions.map((dimension) => (
          <div key={dimension.title} className="rounded-md border border-white/10 bg-white/[0.03] px-3 py-2">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-xs font-semibold text-slate-300">{dimension.title}</span>
              <span className={cn('font-mono text-sm font-semibold tabular-nums', toneText[dimension.tone])}>
                {dimension.value}
              </span>
            </div>
            <div className="mt-1 text-[11px] leading-4 text-slate-500">{dimension.unit}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
