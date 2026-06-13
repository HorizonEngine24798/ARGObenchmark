import type { TraceCatalogEntry, TracePhase } from './types';

export const traceCatalog: TraceCatalogEntry[] = [
  {
    id: 'trace-1-shire-chronicle',
    title: 'Wrong selected pony answer',
    duration: '43:08',
    searches: 146,
    domains: 157,
    candidates: 34,
    backtracks: 26,
    verificationSteps: 12,
    status: 'near_miss',
  },
  {
    id: 'trace-2-entwash-parcel',
    title: 'Wrong selected Gimli answer',
    duration: '24:56',
    searches: 105,
    domains: 132,
    candidates: 60,
    backtracks: 39,
    verificationSteps: 14,
    status: 'near_miss',
  },
  {
    id: 'trace-3-bywater-count',
    title: 'Correct Battle of Bywater answer',
    duration: '39:47',
    searches: 124,
    domains: 149,
    candidates: 75,
    backtracks: 46,
    verificationSteps: 18,
    status: 'solved',
  },
];

export const featuredTraceTimeline: TracePhase[] = [
  {
    label: 'Decompose',
    kind: 'search',
    start: 0,
    end: 13,
    summary: 'Translate the prompt into water, vessel, storyteller, book-order, recipient, and people/race clues.',
  },
  {
    label: 'Explore',
    kind: 'read',
    start: 13,
    end: 44,
    summary: 'Fan out across Fangorn, Isengard, Shire gifts, Middle-earth peoples, song branches, and object-use puzzles.',
  },
  {
    label: 'Backtrack',
    kind: 'backtrack',
    start: 44,
    end: 61,
    summary: 'Reject strong near matches that fail the vessel, recipient, or people/race requirement.',
  },
  {
    label: 'Verify',
    kind: 'verify',
    start: 61,
    end: 82,
    summary: 'Cross-check object pages, character lore, route context, and Grey Havens evidence for the surviving branch.',
  },
  {
    label: 'Misconverge',
    kind: 'synthesize',
    start: 82,
    end: 100,
    summary: 'Converge on Gimli, Glittering Caves, and Dwarf, which the answer key marks as incorrect.',
  },
];
