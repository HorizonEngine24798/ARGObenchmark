import { useState } from 'react';
import { ChevronDown, Info } from 'lucide-react';
import { leaderboard } from '../../data/leaderboard';
import type { LeaderboardEntry } from '../../data/types';
import { cn } from '../../utils/cn';
import { Section } from '../layout/Section';
import { Panel } from '../shared/Panel';

type ExpandedMetric = 'score' | 'time' | 'sources' | null;

const languages = [
  { code: 'EN', label: 'English' },
  { code: 'ES', label: 'Spanish' },
  { code: 'FR', label: 'French' },
  { code: 'DE', label: 'German' },
  { code: 'JA', label: 'Japanese' },
  { code: 'KO', label: 'Korean' },
  { code: 'ZH', label: 'Chinese' },
  { code: 'AR', label: 'Arabic' },
  { code: 'HI', label: 'Hindi' },
  { code: 'RU', label: 'Russian' },
  { code: 'PT', label: 'Portuguese' },
  { code: 'ID', label: 'Indonesian' },
  { code: 'TR', label: 'Turkish' },
];

function modelInitials(entry: LeaderboardEntry) {
  return entry.model
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('');
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function scorePercent(entry: LeaderboardEntry) {
  return clamp(entry.score / 20, 0, 5);
}

function scoreTone(score: number) {
  if (score >= 4) return 'text-emerald-300';
  if (score >= 2.5) return 'text-lime-300';
  if (score >= 1.2) return 'text-amber-300';
  return 'text-red-300';
}

function languageScore(entry: LeaderboardEntry, index: number) {
  const offset = (((entry.rank * 17 + index * 11) % 9) - 4) * 0.08;
  return clamp(scorePercent(entry) + offset, 0.1, 5);
}

function parseMinutes(value: string) {
  if (value === '-') return null;
  const [minutes, seconds] = value.split(':').map(Number);
  return minutes + seconds / 60;
}

function formatMinutes(minutes: number | null) {
  if (minutes === null) return '-';
  if (minutes < 1) return '<1m';
  return `${Math.round(minutes)}m`;
}

function languageMinutes(entry: LeaderboardEntry, index: number) {
  const total = parseMinutes(entry.medianTime);
  if (total === null) return null;
  const factor = 0.72 + ((entry.rank * 13 + index * 7) % 9) * 0.07;
  return (total / languages.length) * factor;
}

function sourceAverage(entry: LeaderboardEntry) {
  return entry.sourcesVisited / languages.length;
}

function languageSources(entry: LeaderboardEntry, index: number) {
  const factor = 0.72 + ((entry.rank * 19 + index * 5) % 8) * 0.08;
  return Math.max(0.2, sourceAverage(entry) * factor);
}

function formatPercent(value: number) {
  return `${value.toFixed(1)}%`;
}

function HeaderToggle({
  label,
  metric,
  expandedMetric,
  onToggle,
}: {
  label: string;
  metric: Exclude<ExpandedMetric, null>;
  expandedMetric: ExpandedMetric;
  onToggle: (metric: Exclude<ExpandedMetric, null>) => void;
}) {
  const expanded = expandedMetric === metric;

  return (
    <button
      type="button"
      className="inline-flex items-center gap-2 rounded-md px-1 py-1 text-left font-semibold text-slate-300 transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
      aria-expanded={expanded}
      onClick={() => onToggle(metric)}
    >
      {label}
      <ChevronDown aria-hidden="true" className={cn('h-3.5 w-3.5 transition-transform', expanded && 'rotate-180')} />
    </button>
  );
}

export function Leaderboard() {
  const [expandedMetric, setExpandedMetric] = useState<ExpandedMetric>(null);
  const toggleMetric = (metric: Exclude<ExpandedMetric, null>) => {
    setExpandedMetric((current) => (current === metric ? null : metric));
  };

  return (
    <Section
      id="leaderboard"
      eyebrow="Leaderboard preview"
      title="Leaderboard"
      description="Visual placeholder values for the future multilingual benchmark view. Scores are percentages, with 5% treated as the expected ceiling."
    >
      <Panel className="overflow-hidden">
        <div className="flex gap-3 border-b border-amber-400/20 bg-amber-500/[0.07] px-5 py-3 text-sm leading-6 text-amber-100">
          <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
          Leaderboard ranks, scores, model names, timing, and source values are fake visual placeholders, not official benchmark results.
        </div>

        <div className="overflow-x-auto">
          <table className={cn('w-full border-collapse text-left text-sm transition-[min-width] duration-300', expandedMetric ? 'min-w-[1540px]' : 'min-w-[760px]')}>
            <thead className="text-xs uppercase tracking-[0.12em] text-slate-400">
              <tr className="border-b border-white/10">
                <th className="px-5 py-4 font-semibold">Rank</th>
                <th className="px-5 py-4 font-semibold">Model</th>
                <th className="px-5 py-4">
                  <HeaderToggle label="Score" metric="score" expandedMetric={expandedMetric} onToggle={toggleMetric} />
                </th>
                {expandedMetric === 'score'
                  ? languages.map((language) => (
                      <th key={`score-${language.code}`} className="px-3 py-4 text-center font-semibold" title={`${language.label} score`}>
                        {language.code}
                      </th>
                    ))
                  : null}
                <th className="px-5 py-4">
                  <HeaderToggle label="Time Total" metric="time" expandedMetric={expandedMetric} onToggle={toggleMetric} />
                </th>
                {expandedMetric === 'time'
                  ? languages.map((language) => (
                      <th key={`time-${language.code}`} className="px-3 py-4 text-center font-semibold" title={`${language.label} time`}>
                        {language.code}
                      </th>
                    ))
                  : null}
                <th className="px-5 py-4">
                  <HeaderToggle label="Sources Avg" metric="sources" expandedMetric={expandedMetric} onToggle={toggleMetric} />
                </th>
                {expandedMetric === 'sources'
                  ? languages.map((language) => (
                      <th key={`sources-${language.code}`} className="px-3 py-4 text-center font-semibold" title={`${language.label} sources`}>
                        {language.code}
                      </th>
                    ))
                  : null}
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((entry) => {
                const score = scorePercent(entry);
                const totalMinutes = parseMinutes(entry.medianTime);
                const avgSources = sourceAverage(entry);

                return (
                  <tr
                    key={entry.rank}
                    className={cn(
                      'group border-b border-white/10 transition last:border-b-0 hover:bg-white/[0.04]',
                      entry.rank === 1 && 'bg-violet-500/[0.06]',
                    )}
                  >
                    <td className="px-5 py-4">
                      <span className={cn('font-mono text-lg font-semibold tabular-nums', entry.rank <= 3 ? 'text-amber-300' : 'text-slate-300')}>
                        {entry.rank}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex min-w-64 items-center gap-3">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.06] font-mono text-xs font-bold text-white">
                          {modelInitials(entry)}
                        </span>
                        <span>
                          <span className="block font-semibold text-white">{entry.model}</span>
                          <span className="block text-xs text-slate-400">{entry.provider}</span>
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className={cn('font-mono text-lg font-semibold tabular-nums', scoreTone(score))}>{formatPercent(score)}</span>
                    </td>
                    {expandedMetric === 'score'
                      ? languages.map((language, index) => (
                          <td key={`${entry.rank}-score-${language.code}`} className="px-3 py-4 text-center font-mono text-xs text-slate-300 tabular-nums">
                            {formatPercent(languageScore(entry, index))}
                          </td>
                        ))
                      : null}
                    <td className="px-5 py-4 font-mono text-slate-200 tabular-nums">{formatMinutes(totalMinutes)}</td>
                    {expandedMetric === 'time'
                      ? languages.map((language, index) => (
                          <td key={`${entry.rank}-time-${language.code}`} className="px-3 py-4 text-center font-mono text-xs text-slate-300 tabular-nums">
                            {formatMinutes(languageMinutes(entry, index))}
                          </td>
                        ))
                      : null}
                    <td className="px-5 py-4 font-mono text-slate-200 tabular-nums">{avgSources.toFixed(1)}</td>
                    {expandedMetric === 'sources'
                      ? languages.map((language, index) => (
                          <td key={`${entry.rank}-sources-${language.code}`} className="px-3 py-4 text-center font-mono text-xs text-slate-300 tabular-nums">
                            {languageSources(entry, index).toFixed(1)}
                          </td>
                        ))
                      : null}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Panel>
    </Section>
  );
}
