import type { DifficultyDimension } from '../../data/types';
import { cn } from '../../utils/cn';

type DifficultyMetricMatrixProps = {
  dimensions: DifficultyDimension[];
};

const toneText = {
  violet: 'text-violet-300',
  blue: 'text-sky-300',
  green: 'text-emerald-300',
  amber: 'text-amber-300',
  red: 'text-red-300',
};

const toneFill = {
  violet: 'bg-violet-400',
  blue: 'bg-sky-400',
  green: 'bg-emerald-400',
  amber: 'bg-amber-300',
  red: 'bg-red-400',
};

export function DifficultyMetricMatrix({ dimensions }: DifficultyMetricMatrixProps) {
  return (
    <div className="grid gap-3" aria-label="Trace-derived difficulty counts">
      {dimensions.map((dimension) => (
        <div key={dimension.title} className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-sm font-semibold text-white">{dimension.title}</div>
              <div className="mt-1 text-xs text-slate-400">{dimension.detail}</div>
            </div>
            <div className="text-right">
              <div className={cn('font-mono text-3xl font-semibold leading-none tabular-nums', toneText[dimension.tone])}>
                {dimension.value}
              </div>
              <div className="mt-1 max-w-28 text-xs leading-4 text-slate-400">{dimension.unit}</div>
            </div>
          </div>
          <div className="mt-4 h-2 rounded-full bg-slate-800">
            <div
              className={cn('h-2 rounded-full', toneFill[dimension.tone])}
              style={{ width: `${dimension.visualWeight}%` }}
            />
          </div>
        </div>
      ))}
      <p className="text-xs leading-5 text-slate-500">
        Bar lengths are visually normalized across different units; displayed numerals are the underlying trace counts.
      </p>
    </div>
  );
}
