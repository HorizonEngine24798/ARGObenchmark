import { AlertTriangle, ArrowRight, CheckCircle2, Database, FileImage, Info, Languages, Play, Search, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { benchmarkSummary } from '../../data/benchmarkSummary';
import { difficultyDimensionsFor } from '../../data/difficultyProfiles';
import type { FeaturedTrace } from '../../data/types';
import { DifficultyHexProfile } from '../difficulty/DifficultyHexProfile';
import { Badge } from '../shared/Badge';
import { Button } from '../shared/Button';
import { Panel } from '../shared/Panel';
import { TraceProfileTabs } from '../trace/TraceProfileTabs';

const capabilities = [
  { label: 'web search planning', icon: Search },
  { label: 'multimodal input processing', icon: FileImage },
  { label: 'multilingual understanding', icon: Languages },
  { label: 'long context synthesis', icon: Sparkles },
];

type HeroProps = {
  selectedTrace: FeaturedTrace;
  traces: FeaturedTrace[];
  onSelectTrace: (id: string) => void;
};

export function Hero({ selectedTrace, traces, onSelectTrace }: HeroProps) {
  const dimensions = difficultyDimensionsFor(selectedTrace);
  const answerWrong = selectedTrace.answerKey.status === 'incorrect';
  const answerTone = answerWrong
    ? 'border-orange-400/30 bg-orange-500/10 text-orange-200'
    : 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200';
  const sideStats = [
    { value: selectedTrace.metricStrip.searchSteps, label: 'Search actions' },
    { value: selectedTrace.metricStrip.uniqueDomainsEstimate, label: 'Domains surfaced' },
    { value: selectedTrace.metricStrip.falseLeadCount, label: 'False leads' },
    { value: selectedTrace.metricStrip.backtrackCount, label: 'Backtracks' },
  ];

  return (
    <section id="top" className="relative overflow-hidden py-12 md:py-16 lg:py-20">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(15,23,42,0.48),rgba(3,7,18,0.94))]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <Badge tone="violet">Multilingual Browsing Benchmark</Badge>
          <h1 className="mt-5 w-full text-5xl font-semibold leading-[0.98] tracking-normal text-white sm:text-6xl lg:text-7xl">
            One Benchmark,
            <span className="block text-violet-300">Many Tortured AI</span>
          </h1>

          <p className="mt-6 w-full text-base leading-7 text-slate-300 sm:text-lg">
            DiabolicalBench evaluates whether AI agents can search, cross-check, backtrack, and synthesize across 13
            languages when every clue has multiple plausible meanings.
          </p>

          <div className="mt-5 rounded-lg border border-amber-300/30 bg-amber-400/[0.09] p-4 text-amber-50">
            <div className="flex gap-3">
              <Info aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-amber-200" />
              <div>
                <div className="text-sm font-semibold uppercase tracking-[0.14em] text-amber-200">
                  Public demo uses substitutions
                </div>
                <p className="mt-2 text-sm leading-6 text-amber-50/90">
                  The real benchmark questions, answers, and model traces are not shown here. Visible examples preserve
                  the structure of our traces, but the people, references, and connections have been replaced with Lord
                  of the Rings stand-ins.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#leaderboard" icon={<ArrowRight aria-hidden="true" className="h-4 w-4" />}>
              View Leaderboard
            </Button>
            <Button href="#trace" variant="secondary" icon={<Play aria-hidden="true" className="h-4 w-4" />}>
              Explore Trace
            </Button>
          </div>

          <div className="mt-9 grid gap-3 border-t border-white/10 pt-6 sm:grid-cols-2 xl:grid-cols-4">
            {capabilities.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex min-h-16 items-center gap-3 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md border border-sky-400/20 bg-sky-500/10 text-sky-200">
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <span className="text-sm leading-5 text-slate-300">{item.label}</span>
                </div>
              );
            })}
          </div>
        </motion.div>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(420px,1.05fr)]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
          >
            <DifficultyHexProfile trace={selectedTrace} dimensions={dimensions} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="grid gap-4"
          >
            <div>
              <div className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Select profile</div>
              <TraceProfileTabs traces={traces} selectedTraceId={selectedTrace.id} onSelectTrace={onSelectTrace} compact />
            </div>

            <div className="grid grid-cols-2 gap-3">
              {sideStats.map((stat) => (
                <Panel key={stat.label} className="p-4">
                  <div className="font-mono text-2xl font-semibold tabular-nums text-white">{stat.value}</div>
                  <div className="mt-1 text-xs leading-5 text-slate-400">{stat.label}</div>
                </Panel>
              ))}
            </div>
            <Panel className="p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-sky-300">
                    <Database aria-hidden="true" className="h-3.5 w-3.5" />
                    {benchmarkSummary.benchmarkVersion}
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{selectedTrace.metricStrip.oneSentenceDifficultyClaim}</p>
                </div>
              </div>
              <div className="mt-4 grid gap-3 border-t border-white/10 pt-4">
                <div className={`rounded-lg border p-3 ${answerTone}`}>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]">
                    {answerWrong ? (
                      <AlertTriangle aria-hidden="true" className="h-3.5 w-3.5" />
                    ) : (
                      <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5" />
                    )}
                    Selected answer
                  </div>
                  <div className="mt-2 text-base font-semibold text-white">{selectedTrace.answerKey.modelConvergedAnswer}</div>
                  <p className="mt-1 text-xs leading-5 text-slate-400">
                    {answerWrong ? 'The answer key marks this selected answer as wrong.' : 'The answer key marks this selected answer as correct.'}
                  </p>
                </div>
                <div className="rounded-lg border border-emerald-400/25 bg-emerald-500/10 p-3">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-200">
                    <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5" />
                    Real answer
                  </div>
                  <div className="mt-2 font-mono text-2xl font-semibold text-emerald-100">{selectedTrace.answerKey.correctAnswer}</div>
                  <p className="mt-1 text-xs leading-5 text-slate-400">{selectedTrace.answerKey.context}</p>
                </div>
              </div>
            </Panel>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
