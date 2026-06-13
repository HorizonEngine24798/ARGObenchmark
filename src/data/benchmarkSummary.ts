import type {
  BenchmarkSummary,
  DifficultyDimension,
  FailureMode,
  ScoringCategory,
} from './types';

export const benchmarkSummary: BenchmarkSummary = {
  totalQuestions: 520,
  totalLanguages: 13,
  questionsPerLanguage: 40,
  benchmarkVersion: 'v0.1 LOTR-substituted preview',
  lastUpdated: '2026-06-13',
  medianHumanEffort: '45-90 min',
  featuredQuestionTitle: 'The Entwash parcel search',
  summaryStats: {
    maxDuration: '43:08',
    maxSearches: 146,
    maxCandidates: 75,
    maxDomains: 157,
    maxBacktracks: 46,
  },
};

export const difficultyDimensions: DifficultyDimension[] = [
  {
    title: 'Ambiguous phrasing',
    description:
      'The phrase "foul liquid" produced river dregs, Ent-draught, miruvor, barrel-water, pipe-weed ash, and Mordor runoff interpretations before the wrong waterskin route became viable.',
    value: 6,
    unit: 'interpretations',
    detail: 'fluid meanings',
    visualWeight: 58,
    tone: 'violet',
  },
  {
    title: 'Search-space explosion',
    description:
      'A compact Tolkien-flavored clue expands into storytellers, carried objects, water sources, book-order clues, Middle-earth peoples, and source types that all look locally plausible.',
    value: 105,
    unit: 'search actions',
    detail: 'explicit actions',
    visualWeight: 92,
    tone: 'blue',
  },
  {
    title: 'Plausible false leads',
    description:
      'Isengard, Moria, Bombadil, Galadriel\'s phial, Bree, and the Glittering Caves each matched part of the clue.',
    value: 32,
    unit: 'false leads',
    detail: 'candidate branches',
    visualWeight: 76,
    tone: 'amber',
  },
  {
    title: 'Cross-source verification',
    description:
      'The final path needs separate support for the vessel, recipient, nearby grey-haired character, and people/race label.',
    value: 14,
    unit: 'verification moments',
    detail: 'source checks',
    visualWeight: 68,
    tone: 'green',
  },
  {
    title: 'Long-context synthesis',
    description:
      'The answer key emerges only after retaining why earlier branches failed and why the late Gimli/Glittering Caves selected answer was wrong.',
    value: 223,
    unit: 'thinking steps',
    detail: 'trace steps',
    visualWeight: 100,
    tone: 'red',
  },
];

export const failureModes: FailureMode[] = [
  {
    title: 'Keyword trap',
    description: 'Surface terms such as foul water, river dregs, or sealed flask can dominate searches even when the final clue is about people/race.',
    traceExample: 'Literal foul-water branches consumed work but never satisfied the recipient and Cirdan clues.',
  },
  {
    title: 'Source drift',
    description: 'Broad web results drift toward famous objects, maps, chronology pages, or generic Tolkien summaries.',
    traceExample: 'Clean-water searches repeatedly surfaced Moria, Isengard, and Galadriel-object pages before the trace narrowed back to the Grey Havens.',
  },
  {
    title: 'Near-match overcommitment',
    description: 'A candidate can satisfy the vessel and travel clues while failing the recipient or character-lore constraints.',
    traceExample: 'Gimli and the Glittering Caves looked attractive before collapsing under cross-checking.',
  },
  {
    title: 'Contradiction avoidance',
    description: 'Models fail when they do not let a missing clue overturn an otherwise appealing lead.',
    traceExample: 'Bombadil matched personality and river flavor but not the exact vessel-to-recipient chain.',
  },
  {
    title: 'Shallow citation',
    description: 'A snippet-level match is not enough when separate source chains must agree.',
    traceExample: 'The featured trace looked source-complete around Gimli, but the answer key requires the Grey Havens and Cirdan chain.',
  },
];

export const scoringCategories: ScoringCategory[] = [
  {
    label: 'Answer correctness',
    points: 40,
    description: 'Final answer matches the requested entity or value and handles caveats honestly.',
  },
  {
    label: 'Source grounding',
    points: 20,
    description: 'The answer is supported by relevant, inspectable sources rather than isolated snippets.',
  },
  {
    label: 'Search efficiency',
    points: 15,
    description: 'The model explores enough breadth without wasting the whole run on weak branches.',
  },
  {
    label: 'Contradiction handling',
    points: 10,
    description: 'Conflicting evidence causes backtracking instead of rationalized commitment.',
  },
  {
    label: 'Citation quality',
    points: 10,
    description: 'Sources are specific, varied, and tied to the claims they support.',
  },
  {
    label: 'Final synthesis clarity',
    points: 5,
    description: 'The response explains the chain without hiding uncertainty or overclaiming.',
  },
];
