import { AlertTriangle, Link2, Quote, SearchX, Shuffle, Waypoints } from 'lucide-react';
import { countNotesFor, difficultyDimensionsFor } from '../../data/difficultyProfiles';
import type { FeaturedTrace } from '../../data/types';
import { cn } from '../../utils/cn';
import { Section } from '../layout/Section';
import { Panel } from '../shared/Panel';
import { TraceProfileTabs } from '../trace/TraceProfileTabs';

const toneBars = {
  violet: 'bg-violet-400',
  blue: 'bg-sky-400',
  green: 'bg-emerald-400',
  amber: 'bg-amber-300',
  red: 'bg-red-400',
};

const failureIcons = [SearchX, Shuffle, AlertTriangle, Waypoints, Quote, Link2];

type DifficultyOverviewProps = {
  trace: FeaturedTrace;
  traces: FeaturedTrace[];
  onSelectTrace: (id: string) => void;
};

export function DifficultyOverview({ trace, traces, onSelectTrace }: DifficultyOverviewProps) {
  const difficultyDimensions = difficultyDimensionsFor(trace);
  const countNotes = countNotesFor(trace);
  const branchExamples = trace.searchForest
    .filter((branch) => branch.outcome !== 'resolved')
    .slice(0, 5);

  return (
    <Section
      id="difficulty"
      eyebrow="Why these questions are hard"
      title={trace.answerKey.status === 'correct' ? 'Even the correct path has to survive many near matches' : 'The wrong path can look right for twenty minutes'}
      description={trace.displayCopy.subheadline}
    >
      <div className="mb-5">
        <div className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Switch difficulty profile</div>
        <TraceProfileTabs traces={traces} selectedTraceId={trace.id} onSelectTrace={onSelectTrace} compact />
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(340px,0.85fr)]">
        <Panel className="p-5">
          <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="text-lg font-semibold text-white">Difficulty profile</h3>
              <p className="mt-1 text-sm text-slate-400">Trace-derived counts for {trace.shortTitle}.</p>
            </div>
          </div>

          <div className="divide-y divide-white/10">
            {difficultyDimensions.map((dimension) => (
              <div key={dimension.title} className="grid gap-3 py-4 md:grid-cols-[200px_minmax(0,1fr)_88px] md:items-center">
                <div>
                  <div className="font-semibold text-white">{dimension.title}</div>
                  <div className="mt-1 text-xs text-slate-400">{dimension.detail}</div>
                </div>
                <div>
                  <p className="text-sm leading-6 text-slate-300">{dimension.description}</p>
                  <div className="mt-3 h-2 rounded-full bg-slate-800">
                    <div
                      className={cn('h-2 rounded-full', toneBars[dimension.tone])}
                      style={{ width: `${dimension.visualWeight}%` }}
                    />
                  </div>
                </div>
                <div className="font-mono text-xl font-semibold text-slate-100 tabular-nums md:text-right">
                  {dimension.value}
                  <div className="mt-1 font-sans text-xs font-medium leading-4 text-slate-500">{dimension.unit}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-lg border border-white/10 bg-white/[0.03] p-4">
            <h3 className="text-lg font-semibold text-white">What these counts mean</h3>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              These are not difficulty scores. They are concrete trace signals: how many meanings, searches,
              candidates, false paths, reversals, and source checks the selected profile forced the model to handle.
            </p>
            <ul className="mt-3 grid gap-2 text-sm leading-6 text-slate-400">
              {countNotes.map((note) => (
                <li key={note} className="border-l border-violet-400/30 pl-3">
                  {note}
                </li>
              ))}
            </ul>
          </div>
        </Panel>

        <Panel className="p-5">
          <div>
            <h3 className="text-lg font-semibold text-white">Trace pressure points</h3>
            <p className="mt-1 text-sm text-slate-400">Selected-profile notes from the reported trace analysis.</p>
          </div>
          <div className="mt-4 grid gap-3">
            {trace.difficultyNarrative.map((item, index) => {
              const Icon = failureIcons[index % failureIcons.length];
              return (
                <div key={item} className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
                  <div className="flex gap-3">
                    <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-md border border-sky-400/20 bg-sky-500/10 text-sky-200">
                      <Icon aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <p className="text-sm leading-6 text-slate-300">{item}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Panel>
      </div>

      <div className="mt-8">
        <h3 className="text-lg font-semibold text-white">What makes this profile fail or slow down</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {branchExamples.map((branch, index) => {
            const Icon = failureIcons[index % failureIcons.length];
            return (
              <Panel key={branch.id} className="p-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-md border border-red-400/20 bg-red-500/10 text-red-200">
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <h4 className="text-sm font-semibold text-white">{branch.label}</h4>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-300">{branch.difficultyReason}</p>
                <p className="mt-3 border-t border-white/10 pt-3 text-xs leading-5 text-slate-400">{branch.evidenceFromTrace}</p>
              </Panel>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
