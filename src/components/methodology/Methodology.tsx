import { ClipboardCheck, Gauge, Globe2, Info, ShieldCheck } from 'lucide-react';
import { scoringCategories } from '../../data/benchmarkSummary';
import type { FeaturedTrace } from '../../data/types';
import { Section } from '../layout/Section';
import { Panel } from '../shared/Panel';

const rules = [
  {
    title: 'Multilingual by design',
    description: 'The benchmark spans 13 languages with 40 questions per language, for 520 total browsing problems.',
    icon: Globe2,
  },
  {
    title: 'Browsing is required',
    description: 'A confident answer needs web search, source comparison, and citation discipline rather than memorized facts.',
    icon: ClipboardCheck,
  },
  {
    title: 'Success is a complete chain',
    description: 'A candidate must satisfy every clue, not only the most searchable or distinctive phrase.',
    icon: ShieldCheck,
  },
  {
    title: 'Contradictions count',
    description: 'Runs are rewarded for rejecting attractive candidates when a later source breaks the chain.',
    icon: Gauge,
  },
  {
    title: 'Curated now, automated later',
    description: 'The prototype uses curated runs and manually maintained display data while scoring design matures.',
    icon: Gauge,
  },
];

type MethodologyProps = {
  selectedTrace: FeaturedTrace;
};

export function Methodology({ selectedTrace }: MethodologyProps) {
  const total = scoringCategories.reduce((sum, category) => sum + category.points, 0);

  return (
    <Section
      id="methodology"
      eyebrow="Methodology"
      title="Scored for browsing, not guessing"
      description="This section shows a fake visual placeholder rubric for how scoring could work across 13 languages; it is not an official or finalized benchmark methodology."
    >
      <Panel className="mb-5 border-amber-400/20 bg-amber-500/[0.07] p-4">
        <div className="flex gap-3 text-sm leading-6 text-amber-100">
          <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
          Methodology weights, rubric values, and category scores are fake visual placeholders while the benchmark design is still being shaped.
        </div>
      </Panel>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_420px]">
        <Panel className="p-5">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-white">Scoring rubric</h3>
              <p className="mt-1 text-sm text-slate-400">Prototype weights for layout and communication testing.</p>
            </div>
            <div className="font-mono text-2xl font-semibold text-white tabular-nums">{total}</div>
          </div>

          <div className="space-y-4">
            {scoringCategories.map((category) => (
              <div key={category.label}>
                <div className="flex items-center justify-between gap-4">
                  <div className="font-semibold text-white">{category.label}</div>
                  <div className="font-mono text-sm text-slate-300 tabular-nums">{category.points} pts</div>
                </div>
                <p className="mt-1 text-sm leading-6 text-slate-400">{category.description}</p>
                <div className="mt-2 h-2 rounded-full bg-slate-800">
                  <div className="h-2 rounded-full bg-violet-400" style={{ width: `${(category.points / total) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <Panel className="p-4">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-md border border-violet-400/20 bg-violet-500/10 text-violet-200">
                <Gauge aria-hidden="true" className="h-4 w-4" />
              </span>
              <h3 className="text-sm font-semibold text-white">Active profile</h3>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              {selectedTrace.title}: {selectedTrace.metricStrip.searchSteps} searches, {selectedTrace.metricStrip.falseLeadCount} false leads,
              {selectedTrace.metricStrip.verificationMoments} verification moments.
            </p>
          </Panel>
          {rules.map((rule) => {
            const Icon = rule.icon;
            return (
              <Panel key={rule.title} className="p-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-md border border-sky-400/20 bg-sky-500/10 text-sky-200">
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <h3 className="text-sm font-semibold text-white">{rule.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-300">{rule.description}</p>
              </Panel>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
