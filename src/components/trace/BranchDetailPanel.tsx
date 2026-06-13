import { ExternalLink, Search, Target, Waypoints } from 'lucide-react';
import type { SearchForestBranch } from '../../data/types';
import { cn } from '../../utils/cn';
import { Panel } from '../shared/Panel';
import { StatusDot, outcomeTone } from '../shared/StatusDot';

type BranchDetailPanelProps = {
  branch: SearchForestBranch;
};

function outcomeLabel(outcome: SearchForestBranch['outcome']) {
  return outcome.replace('_', ' ');
}

function ChipList({ items, tone = 'slate' }: { items: string[]; tone?: 'slate' | 'sky' | 'violet' }) {
  const toneClass =
    tone === 'sky'
      ? 'border-sky-400/20 bg-sky-500/10 text-sky-100'
      : tone === 'violet'
        ? 'border-violet-400/20 bg-violet-500/10 text-violet-100'
        : 'border-white/10 bg-white/[0.04] text-slate-200';

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span key={item} className={cn('rounded-md border px-2 py-1 text-xs leading-5', toneClass)}>
          {item}
        </span>
      ))}
    </div>
  );
}

export function BranchDetailPanel({ branch }: BranchDetailPanelProps) {
  return (
    <Panel className="p-5">
      <div className="flex flex-col gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-xl font-semibold text-white">{branch.label}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-300">{branch.intent}</p>
        </div>
        <StatusDot label={outcomeLabel(branch.outcome)} tone={outcomeTone(branch.outcome)} className="shrink-0 capitalize" />
      </div>

      <div className="mt-5 space-y-5">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
            <Search aria-hidden="true" className="h-3.5 w-3.5" />
            Representative queries
          </div>
          <ChipList items={branch.representativeQueries} tone="sky" />
        </div>

        <div>
          <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
            <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
            Domains surfaced
          </div>
          <ChipList items={branch.representativeDomains} />
        </div>

        <div>
          <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
            <Target aria-hidden="true" className="h-3.5 w-3.5" />
            Candidate ideas
          </div>
          <ChipList items={branch.candidateIdeas} tone="violet" />
        </div>

        <div className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
            <Waypoints aria-hidden="true" className="h-3.5 w-3.5" />
            Why this branch is difficult
          </div>
          <p className="mt-2 text-sm leading-6 text-slate-300">{branch.difficultyReason}</p>
          <p className="mt-3 border-t border-white/10 pt-3 text-xs leading-5 text-slate-400">{branch.evidenceFromTrace}</p>
        </div>
      </div>
    </Panel>
  );
}
