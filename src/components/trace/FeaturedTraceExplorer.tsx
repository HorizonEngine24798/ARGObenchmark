import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Database, ExternalLink, GitBranch, Info, Search, ShieldCheck, Target, Timer, Waypoints } from 'lucide-react';
import type { FeaturedTrace } from '../../data/types';
import { cn } from '../../utils/cn';
import { Section } from '../layout/Section';
import { Panel } from '../shared/Panel';
import { Stat } from '../shared/Stat';
import { BranchDetailPanel } from './BranchDetailPanel';
import { CandidateFunnel } from './CandidateFunnel';
import { SearchForestGraph } from './SearchForestGraph';
import { TraceTimeline } from './TraceTimeline';
import { TraceProfileTabs } from './TraceProfileTabs';

function metricsFor(trace: FeaturedTrace) {
  return [
    {
      label: 'Duration',
      value: trace.metricStrip.duration,
      detail: 'single run',
      tone: 'violet' as const,
      icon: Timer,
    },
    {
      label: 'Searches',
      value: trace.metricStrip.searchSteps,
      detail: 'explicit actions',
      tone: 'blue' as const,
      icon: Search,
    },
    {
      label: 'Domains',
      value: trace.metricStrip.uniqueDomainsEstimate,
      detail: 'visible estimate',
      tone: 'green' as const,
      icon: Database,
    },
    {
      label: 'False leads',
      value: trace.metricStrip.falseLeadCount,
      detail: 'candidate branches',
      tone: 'amber' as const,
      icon: Target,
    },
    {
      label: 'Backtracks',
      value: trace.metricStrip.backtrackCount,
      detail: 'trace signals',
      tone: 'red' as const,
      icon: Waypoints,
    },
  ];
}

type FeaturedTraceExplorerProps = {
  selectedTrace: FeaturedTrace;
  traces: FeaturedTrace[];
  onSelectTrace: (id: string) => void;
};

export function FeaturedTraceExplorer({ selectedTrace, traces, onSelectTrace }: FeaturedTraceExplorerProps) {
  const [selectedId, setSelectedId] = useState(selectedTrace.searchForest[0].id);

  useEffect(() => {
    setSelectedId(selectedTrace.searchForest[0]?.id ?? '');
  }, [selectedTrace.id, selectedTrace.searchForest]);

  const selectedBranch = useMemo(
    () => selectedTrace.searchForest.find((branch) => branch.id === selectedId) ?? selectedTrace.searchForest[0],
    [selectedId, selectedTrace.searchForest],
  );
  const metrics = metricsFor(selectedTrace);
  const answerIsWrong = selectedTrace.answerKey.status === 'incorrect';

  return (
    <Section
      id="trace"
      eyebrow="Featured trace explorer"
      title={selectedTrace.displayCopy.headline}
      description={selectedTrace.displayCopy.subheadline}
    >
      <div className="mb-5">
        <TraceProfileTabs traces={traces} selectedTraceId={selectedTrace.id} onSelectTrace={onSelectTrace} />
      </div>

      <Panel className="mb-5 border-amber-300/25 bg-amber-400/[0.08] p-4">
        <div className="flex gap-3 text-sm leading-6 text-amber-50">
          <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-amber-200" />
          These traces are shape-preserving Lord of the Rings substitutions. The real benchmark questions, responses,
          entities, and citations are intentionally withheld.
        </div>
      </Panel>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <Stat
              key={metric.label}
              label={metric.label}
              value={metric.value}
              detail={metric.detail}
              tone={metric.tone}
              icon={<Icon aria-hidden="true" className="h-5 w-5" />}
              className="min-h-32"
            />
          );
        })}
      </div>

      <Panel
        className={cn(
          'mt-6 overflow-hidden',
          answerIsWrong ? 'border-orange-400/30 bg-orange-500/[0.06]' : 'border-emerald-400/30 bg-emerald-500/[0.06]',
        )}
      >
        <div className="grid gap-4 p-5">
          <div
            className={cn(
              'rounded-lg border p-4',
              answerIsWrong ? 'border-orange-400/30 bg-orange-500/10' : 'border-emerald-400/30 bg-emerald-500/10',
            )}
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div
                  className={cn(
                    'inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]',
                    answerIsWrong ? 'text-orange-200' : 'text-emerald-200',
                  )}
                >
                  {answerIsWrong ? (
                    <AlertTriangle aria-hidden="true" className="h-3.5 w-3.5" />
                  ) : (
                    <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5" />
                  )}
                  Selected answer
                </div>
                <h3 className="mt-3 text-xl font-semibold text-white">
                  {answerIsWrong ? 'This trace selected the wrong answer' : 'This trace selected the correct answer'}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  <span className={cn('font-semibold', answerIsWrong ? 'text-orange-200' : 'text-emerald-200')}>
                    {selectedTrace.answerKey.modelConvergedAnswer}
                  </span>
                </p>
              </div>
              <span
                className={cn(
                  'rounded-md border px-2 py-1 text-xs font-semibold uppercase tracking-[0.14em]',
                  answerIsWrong
                    ? 'border-orange-400/30 bg-orange-500/10 text-orange-200'
                    : 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200',
                )}
              >
                {answerIsWrong ? 'Wrong' : 'Correct'}
              </span>
            </div>
          </div>

          <div className="rounded-lg border border-emerald-400/25 bg-emerald-500/10 p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-200">
                  <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5" />
                  Real answer
                </div>
                <div className="mt-2 font-mono text-3xl font-semibold text-emerald-100">{selectedTrace.answerKey.correctAnswer}</div>
                <p className="mt-1 text-sm text-slate-300">{selectedTrace.answerKey.context}</p>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">{selectedTrace.answerKey.explanation}</p>
              </div>
              {selectedTrace.answerKey.sourceUrls.length > 0 ? (
                <div className="flex shrink-0 flex-wrap gap-2">
                  {selectedTrace.answerKey.sourceUrls.map((url, index) => (
                    <a
                      key={url}
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-emerald-400/30 bg-emerald-500/10 px-3 py-2 text-sm font-semibold text-emerald-100 transition hover:bg-emerald-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
                    >
                      {selectedTrace.answerKey.sourceUrls.length > 1 ? `Source ${index + 1}` : 'Source'}
                      <ExternalLink aria-hidden="true" className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
            <ol className="mt-4 grid gap-2 text-sm leading-6 text-slate-300 md:grid-cols-2">
              {selectedTrace.answerKey.evidenceChain.map((item) => (
                <li key={item} className="rounded-md border border-white/10 bg-slate-950/40 px-3 py-2">
                  {item}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Panel>

      <div className="mt-6 grid gap-5 xl:grid-cols-[minmax(0,1.2fr)_minmax(360px,0.8fr)]">
        <Panel className="overflow-hidden p-5">
          <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-sky-300">
                <GitBranch aria-hidden="true" className="h-3.5 w-3.5" />
                Search tree
              </div>
              <h3 className="mt-2 text-lg font-semibold text-white">Every clue grows into staged leads</h3>
            </div>
            <div className="inline-flex items-center gap-2 text-xs text-slate-400">
              <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5 text-emerald-300" />
              {selectedTrace.metricStrip.verificationMoments} verification moments
            </div>
          </div>
          <SearchForestGraph branches={selectedTrace.searchForest} selectedId={selectedId} onSelect={setSelectedId} />
        </Panel>

        <BranchDetailPanel branch={selectedBranch} />
      </div>

      <div className="mt-6">
        <TraceTimeline trace={selectedTrace} />
      </div>

      <div className="mt-8">
        <CandidateFunnel stages={selectedTrace.candidateFunnel} answerStatus={selectedTrace.answerKey.status} />
      </div>
    </Section>
  );
}
