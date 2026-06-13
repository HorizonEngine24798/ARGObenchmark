import { useEffect, useMemo, useRef, useState } from 'react';
import type { MouseEvent, PointerEvent } from 'react';
import { motion } from 'framer-motion';
import { CircleDot, GitBranch } from 'lucide-react';
import type { SearchForestBranch } from '../../data/types';
import { cn } from '../../utils/cn';

type SearchForestGraphProps = {
  branches: SearchForestBranch[];
  selectedId: string;
  onSelect: (id: string) => void;
};

type Point = {
  x: number;
  y: number;
};

type LeadNode = Point & {
  id: string;
  label: string;
  branchId: string;
};

type Layout = {
  root: Point & { id: 'root'; label: string };
  positions: Record<string, Point>;
  stageByBranch: Record<string, number>;
  leads: LeadNode[];
  edges: Array<[string, string]>;
  stageLabels: Array<{ label: string; x: number }>;
  separators: number[];
  width: number;
};

const outcomeStyles = {
  partial: {
    line: '#38bdf8',
    node: 'border-sky-400/45 bg-sky-500/15 text-sky-100 hover:border-sky-300',
    dot: 'bg-sky-300',
  },
  dead_end: {
    line: '#ef4444',
    node: 'border-red-400/45 bg-red-500/15 text-red-100 hover:border-red-300',
    dot: 'bg-red-300',
  },
  promising: {
    line: '#a855f7',
    node: 'border-violet-400/50 bg-violet-500/20 text-violet-100 hover:border-violet-300',
    dot: 'bg-violet-300',
  },
  incorrect: {
    line: '#fb923c',
    node: 'border-orange-400/55 bg-orange-500/20 text-orange-100 hover:border-orange-300',
    dot: 'bg-orange-300',
  },
  resolved: {
    line: '#22c55e',
    node: 'border-emerald-400/55 bg-emerald-500/20 text-emerald-100 hover:border-emerald-300',
    dot: 'bg-emerald-300',
  },
};

const stageX = [220, 390, 560, 730, 900];
const stageY = [
  [320],
  [92, 212, 332, 452],
  [112, 252, 392],
  [212, 452],
  [320],
];

function stageFor(index: number, total: number) {
  if (index === 0) return 0;
  if (index === total - 1) return 4;
  if (index >= total - 3) return 3;
  if (index >= 5) return 2;
  return 1;
}

function labelForStage(index: number, finalOutcome: SearchForestBranch['outcome']) {
  const finalLabel = finalOutcome === 'resolved' ? '5. Answer' : '5. Selected answer';
  return ['1. Parse', '2. Interpret', '3. Test leads', '4. Verify chain', finalLabel][index];
}

function buildLayout(branches: SearchForestBranch[], expandedBranchId: string | null): Layout {
  const root = { id: 'root' as const, label: 'User Question', x: 70, y: 320 };
  const positions: Record<string, Point> = {};
  const stageByBranch: Record<string, number> = {};
  const stageBuckets = new Map<number, SearchForestBranch[]>();

  branches.forEach((branch, index) => {
    const stage = stageFor(index, branches.length);
    stageByBranch[branch.id] = stage;
    const bucket = stageBuckets.get(stage) ?? [];
    bucket.push(branch);
    stageBuckets.set(stage, bucket);
  });

  const expandedStage = expandedBranchId ? stageByBranch[expandedBranchId] : undefined;
  const stageShift = expandedStage === undefined ? 0 : 260;
  const xForStage = (stage: number) => stageX[stage] + (expandedStage !== undefined && stage > expandedStage ? stageShift : 0);

  stageBuckets.forEach((bucket, stage) => {
    const rows = stageY[stage];
    const fallbackSpacing = 520 / Math.max(1, bucket.length + 1);

    bucket.forEach((branch, rowIndex) => {
      positions[branch.id] = {
        x: xForStage(stage),
        y: rows[rowIndex] ?? 48 + fallbackSpacing * (rowIndex + 1),
      };
    });
  });

  const edges: Array<[string, string]> = [];
  const leads: LeadNode[] = [];
  const first = branches[0];
  const final = branches[branches.length - 1];

  if (first) edges.push(['root', first.id]);

  for (let stage = 0; stage < 4; stage += 1) {
    const current = stageBuckets.get(stage) ?? [];
    const next = stageBuckets.get(stage + 1) ?? [];

    current.forEach((source) => {
      const sourcePoint = positions[source.id];
      const nearest = next
        .map((target) => ({ target, distance: Math.abs((positions[target.id]?.y ?? 0) - (sourcePoint?.y ?? 0)) }))
        .sort((a, b) => a.distance - b.distance)
        .slice(0, stage === 0 ? 4 : 2);

      nearest.forEach(({ target }) => edges.push([source.id, target.id]));
    });
  }

  const expandedBranch = expandedBranchId ? branches.find((branch) => branch.id === expandedBranchId) : undefined;

  if (expandedBranch) {
    const index = branches.findIndex((branch) => branch.id === expandedBranch.id);
    const branchIsFinal = expandedBranch.id === final?.id;
    const base = positions[expandedBranch.id];
    const candidateCount = Math.min(branchIsFinal ? 5 : 4, expandedBranch.candidateIdeas.length);
    const candidateSpacing = candidateCount > 4 ? 42 : 50;

    if (base) expandedBranch.candidateIdeas.slice(0, candidateCount).forEach((candidate, candidateIndex) => {
      const label = expandedBranch.outcome === 'incorrect' && branchIsFinal ? `Wrong: ${candidate}` : candidate;
      const id = `${expandedBranch.id}-lead-${candidateIndex}`;
      const lead = {
        id,
        label,
        branchId: expandedBranch.id,
        x: base.x + 210,
        y: base.y + (candidateIndex - (candidateCount - 1) / 2) * candidateSpacing + (index % 2 === 0 ? 0 : 10),
      };
      leads.push(lead);
      edges.push([expandedBranch.id, id]);
    });
  }

  const stageLabelXs = stageX.map((_, index) => xForStage(index));
  const separators = stageLabelXs.slice(0, -1).map((x, index) => (x + stageLabelXs[index + 1]) / 2);
  const maxX = Math.max(...stageLabelXs, ...leads.map((lead) => lead.x), 1040);

  return {
    root,
    positions,
    stageByBranch,
    leads,
    edges,
    separators,
    width: maxX + 110,
    stageLabels: stageLabelXs.map((x, index) => ({
      x,
      label: labelForStage(index, final?.outcome ?? 'partial'),
    })),
  };
}

function pointFor(id: string, layout: Layout): Point {
  if (id === 'root') return layout.root;
  return layout.positions[id] ?? layout.leads.find((node) => node.id === id) ?? layout.root;
}

function branchForNode(id: string, branchById: Map<string, SearchForestBranch>, layout: Layout) {
  const branch = branchById.get(id);
  if (branch) return branch;
  const lead = layout.leads.find((node) => node.id === id);
  return lead ? branchById.get(lead.branchId) : undefined;
}

function nodeHalfSize(id: string, layout: Layout) {
  if (id === 'root') return { width: 56, height: 40 };
  if (layout.leads.some((node) => node.id === id)) return { width: 64, height: 20 };
  return { width: 72, height: 40 };
}

function horizontalEdgePoint(from: Point, to: Point, halfSize: { width: number; height: number }) {
  if (to.x === from.x) {
    return {
      x: from.x,
      y: from.y + (to.y > from.y ? halfSize.height : -halfSize.height),
    };
  }

  return {
    x: from.x + (to.x > from.x ? halfSize.width : -halfSize.width),
    y: from.y,
  };
}

function pathFor(sourceId: string, targetId: string, layout: Layout) {
  const source = pointFor(sourceId, layout);
  const target = pointFor(targetId, layout);
  const sourceEdge = horizontalEdgePoint(source, target, nodeHalfSize(sourceId, layout));
  const targetEdge = horizontalEdgePoint(target, source, nodeHalfSize(targetId, layout));
  const distance = Math.max(56, Math.abs(targetEdge.x - sourceEdge.x) * 0.52);
  return `M ${sourceEdge.x} ${sourceEdge.y} C ${sourceEdge.x + distance} ${sourceEdge.y}, ${targetEdge.x - distance} ${targetEdge.y}, ${targetEdge.x} ${targetEdge.y}`;
}

function formatOutcome(outcome: SearchForestBranch['outcome']) {
  if (outcome === 'incorrect') return 'wrong';
  return outcome.replace('_', ' ');
}

function isInteractiveTarget(target: EventTarget | null) {
  return target instanceof HTMLElement && Boolean(target.closest('button, a, input, textarea, select, [role="button"]'));
}

export function SearchForestGraph({ branches, selectedId, onSelect }: SearchForestGraphProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({
    active: false,
    pointerId: 0,
    startX: 0,
    scrollLeft: 0,
    didDrag: false,
  });
  const branchById = useMemo(() => new Map(branches.map((branch) => [branch.id, branch])), [branches]);
  const layout = useMemo(() => buildLayout(branches, expandedId), [branches, expandedId]);

  useEffect(() => {
    setExpandedId(null);
  }, [branches]);

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    const scrollEl = scrollRef.current;
    if (!scrollEl) return;
    if (event.button !== 0 || isInteractiveTarget(event.target)) return;

    dragRef.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      scrollLeft: scrollEl.scrollLeft,
      didDrag: false,
    };
    scrollEl.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const state = dragRef.current;
    const scrollEl = scrollRef.current;
    if (!state.active || !scrollEl || state.pointerId !== event.pointerId) return;

    const deltaX = event.clientX - state.startX;
    if (Math.abs(deltaX) > 4) {
      state.didDrag = true;
      setIsDragging(true);
      event.preventDefault();
    }
    scrollEl.scrollLeft = state.scrollLeft - deltaX;
  }

  function finishDrag(event: PointerEvent<HTMLDivElement>) {
    const state = dragRef.current;
    const scrollEl = scrollRef.current;
    if (scrollEl && state.active && state.pointerId === event.pointerId && scrollEl.hasPointerCapture(event.pointerId)) {
      scrollEl.releasePointerCapture(event.pointerId);
    }

    const wasDrag = state.didDrag;
    dragRef.current = { ...state, active: false };
    setIsDragging(false);
    if (wasDrag) {
      window.setTimeout(() => {
        dragRef.current.didDrag = false;
      }, 0);
    }
  }

  function handleClickCapture(event: MouseEvent<HTMLDivElement>) {
    if (!dragRef.current.didDrag) return;

    event.preventDefault();
    event.stopPropagation();
    dragRef.current.didDrag = false;
  }

  return (
    <div
      ref={scrollRef}
      className={cn(
        'overflow-x-auto pb-2 select-none',
        isDragging ? 'cursor-grabbing' : 'cursor-grab',
      )}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      onClickCapture={handleClickCapture}
      role="region"
      aria-label="Draggable search tree"
    >
      <div className="relative h-[600px] transition-[min-width] duration-300 ease-out" style={{ minWidth: layout.width }}>
        <svg className="absolute inset-0 h-full w-full" viewBox={`0 0 ${layout.width} 600`} aria-hidden="true">
          <defs>
            <filter id="graph-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {layout.separators.map((x) => (
            <line key={x} x1={x} y1="62" x2={x} y2="560" stroke="rgba(148, 163, 184, 0.10)" strokeDasharray="4 10" />
          ))}
          {layout.edges.map(([source, target]) => {
            const branch = branchForNode(target, branchById, layout);
            const style = branch ? outcomeStyles[branch.outcome] : outcomeStyles.partial;
            const sourceBranch = branchForNode(source, branchById, layout);
            const active = target === selectedId || source === selectedId || branch?.id === selectedId || sourceBranch?.id === selectedId;

            return (
              <motion.path
                key={`${source}-${target}`}
                initial={false}
                animate={{ d: pathFor(source, target, layout) }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
                fill="none"
                stroke={style.line}
                strokeWidth={active ? 2.35 : 1.35}
                strokeOpacity={active ? 0.9 : 0.46}
                strokeDasharray={branch?.outcome === 'dead_end' ? '3 6' : undefined}
                filter={active ? 'url(#graph-glow)' : undefined}
              />
            );
          })}
        </svg>

        {layout.stageLabels.map((stage) => (
          <div
            key={stage.label}
            className="absolute top-3 -translate-x-1/2 rounded-md border border-white/10 bg-slate-950/80 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400"
            style={{ left: stage.x }}
          >
            {stage.label}
          </div>
        ))}

        <div
          className="absolute grid h-20 w-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-lg border border-violet-400/40 bg-violet-500/15 p-3 text-center text-sm font-semibold text-violet-50 shadow-violet transition-all duration-300 ease-out"
          style={{ left: layout.root.x, top: layout.root.y }}
        >
          <GitBranch aria-hidden="true" className="mb-1 h-4 w-4" />
          {layout.root.label}
        </div>

        {branches.map((branch) => {
          const position = layout.positions[branch.id];
          const selected = branch.id === selectedId;
          const styles = outcomeStyles[branch.outcome];

          return (
            <button
              key={branch.id}
              type="button"
              className={cn(
                'absolute flex min-h-20 w-36 -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col justify-center rounded-lg border px-3 py-2 text-center text-xs transition-all duration-300 ease-out',
                'focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950',
                styles.node,
                selected && 'scale-[1.03] shadow-violet ring-1 ring-white/30',
              )}
              style={{ left: position.x, top: position.y }}
              aria-pressed={selected}
              onClick={() => {
                onSelect(branch.id);
                setExpandedId((current) => (current === branch.id ? null : branch.id));
              }}
              onFocus={() => onSelect(branch.id)}
            >
              <span className="mx-auto mb-1 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.12em] opacity-80">
                <span className={cn('h-1.5 w-1.5 rounded-full', styles.dot)} />
                {formatOutcome(branch.outcome)}
              </span>
              <span className="font-semibold leading-4">{branch.label}</span>
              <span className="mt-1 inline-flex justify-center gap-1 text-[10px] text-slate-400">
                <CircleDot aria-hidden="true" className="h-3 w-3" />
                {branch.candidateIdeas.length} leads
              </span>
            </button>
          );
        })}

        {layout.leads.map((lead) => {
          const branch = branchById.get(lead.branchId);
          if (!branch) return null;
          const styles = outcomeStyles[branch.outcome];
          const selected = branch.id === selectedId;

          return (
            <button
              key={lead.id}
              type="button"
              className={cn(
                'absolute flex min-h-10 w-32 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md border px-2 py-1 text-center text-[10px] font-medium leading-4 transition-all duration-300 ease-out',
                'focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950',
                styles.node,
                selected && 'scale-[1.03] shadow-violet ring-1 ring-white/30',
              )}
              style={{ left: lead.x, top: lead.y }}
              aria-label={`Select branch for lead ${lead.label}`}
              onClick={() => {
                onSelect(branch.id);
                setExpandedId(branch.id);
              }}
              onFocus={() => onSelect(branch.id)}
            >
              {lead.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
