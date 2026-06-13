import { Info, LockKeyhole, Rows3, Timer } from 'lucide-react';
import { questionExamples } from '../../data/questionExamples';
import { traceCatalog } from '../../data/traceCatalog';
import type { FeaturedTrace } from '../../data/types';
import { cn } from '../../utils/cn';
import { Section } from '../layout/Section';
import { Badge } from '../shared/Badge';
import { Panel } from '../shared/Panel';

const statusClass = {
  solved: 'text-emerald-300',
  near_miss: 'text-amber-300',
  failed: 'text-red-300',
};

type DatasetSectionProps = {
  selectedTrace: FeaturedTrace;
};

export function DatasetSection({ selectedTrace }: DatasetSectionProps) {
  return (
    <Section
      id="dataset"
      eyebrow="Dataset"
      title="Representative structure, not a leaked answer key"
      description="The intended full set spans 13 languages with 40 questions each. The visible examples keep trace structure while replacing real benchmark content with Lord of the Rings substitutions."
    >
      <Panel className="mb-5 border-amber-300/30 bg-amber-400/[0.09] p-5">
        <div className="flex gap-3 text-sm leading-6 text-amber-50">
          <Info aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-amber-200" />
          <div>
            <div className="font-semibold uppercase tracking-[0.14em] text-amber-200">LOTR substitution notice</div>
            <p className="mt-2">
              We replaced the real questions, answers, cited entities, and response traces with Lord of the Rings
              references. The timings, branching patterns, failure modes, and answer-key mechanics are presented to
              communicate the benchmark shape, not to publish the real dataset.
            </p>
          </div>
        </div>
      </Panel>

      <div className="grid gap-4 lg:grid-cols-3">
        {questionExamples.map((example) => (
          <Panel key={example.title} className="p-5">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-lg font-semibold text-white">{example.title}</h3>
              <LockKeyhole aria-hidden="true" className="h-4 w-4 shrink-0 text-slate-500" />
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-300">{example.domainCluster}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {example.difficultyTags.map((tag) => (
                <Badge key={tag} tone="muted" className="normal-case tracking-normal">
                  {tag}
                </Badge>
              ))}
            </div>

            <div className="mt-5 space-y-3 border-t border-white/10 pt-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Requires</div>
                <p className="mt-1 text-sm leading-6 text-slate-300">{example.requiredCapabilities.join(', ')}</p>
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Common failure</div>
                <p className="mt-1 text-sm leading-6 text-slate-300">{example.modelFailurePattern}</p>
              </div>
              <div className="inline-flex items-center gap-2 text-sm text-slate-300">
                <Timer aria-hidden="true" className="h-4 w-4 text-violet-300" />
                {example.humanEffortEstimate}
              </div>
            </div>
          </Panel>
        ))}
      </div>

      <Panel className="mt-6 overflow-hidden">
        <div className="border-b border-white/10 p-5">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-white">
            <Rows3 aria-hidden="true" className="h-4 w-4 text-sky-300" />
            Curated trace catalog
          </div>
          <p className="mt-1 text-sm text-slate-400">Selected profile: {selectedTrace.title}</p>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-[780px] w-full text-left text-sm">
            <thead className="border-b border-white/10 text-xs uppercase tracking-[0.12em] text-slate-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Trace</th>
                <th className="px-5 py-4 font-semibold">Duration</th>
                <th className="px-5 py-4 font-semibold">Searches</th>
                <th className="px-5 py-4 font-semibold">Domains</th>
                <th className="px-5 py-4 font-semibold">Candidates</th>
                <th className="px-5 py-4 font-semibold">Backtracks</th>
                <th className="px-5 py-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {traceCatalog.map((trace) => {
                const selected = trace.id === selectedTrace.id;
                return (
                  <tr
                    key={trace.id}
                    className={cn(
                      'border-b border-white/10 transition last:border-b-0',
                      selected && 'bg-violet-500/[0.08]',
                    )}
                  >
                    <td className="px-5 py-4 font-semibold text-white">{trace.title}</td>
                    <td className="px-5 py-4 font-mono text-slate-300 tabular-nums">{trace.duration}</td>
                    <td className="px-5 py-4 font-mono text-slate-300 tabular-nums">{trace.searches}</td>
                    <td className="px-5 py-4 font-mono text-slate-300 tabular-nums">{trace.domains}</td>
                    <td className="px-5 py-4 font-mono text-slate-300 tabular-nums">{trace.candidates}</td>
                    <td className="px-5 py-4 font-mono text-slate-300 tabular-nums">{trace.backtracks}</td>
                    <td className={cn('px-5 py-4 font-semibold capitalize', statusClass[trace.status])}>
                      {trace.status.replace('_', ' ')}
                    </td>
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
