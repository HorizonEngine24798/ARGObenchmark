import type { DifficultyDimension, FeaturedTrace } from './types';

type ProfileCopy = {
  ambiguityValue: number;
  ambiguityUnit: string;
  ambiguityDetail: string;
  ambiguityDescription: string;
  countNotes: string[];
};

const profileCopy: Record<string, ProfileCopy> = {
  'trace-1-shire-chronicle': {
    ambiguityValue: 5,
    ambiguityUnit: 'unstable clues',
    ambiguityDetail: 'Shire clue meanings',
    ambiguityDescription:
      'The trace has to disambiguate who is tied to the mapmaking quote, whether drawing means art or mapmaking, which family-name note matters, which father-son pair is intended, and what object is wanted.',
    countNotes: [
      'This public profile keeps the original trace shape while substituting Tolkien entities for benchmark datapoints.',
      'Search actions, leads, false leads, backtracks, and checks come from the preserved trace metrics.',
      'Bar lengths and hex radii are normalized only for visual comparison; the numerals are the values to trust.',
    ],
  },
  'trace-2-entwash-parcel': {
    ambiguityValue: 6,
    ambiguityUnit: 'fluid meanings',
    ambiguityDetail: 'water interpretations',
    ambiguityDescription:
      'The trace treats the foul-liquid phrase as river dregs, Ent-draught, miruvor, barrel-water, pipe-weed ash, and Mordor runoff before the wrong Gimli route appears.',
    countNotes: [
      'The six ambiguity count is the visible set of Tolkien fluid interpretations in the substituted trace.',
      'The 105 search actions are explicit browsing/search moves from the preserved trace analysis.',
      'The selected trace answer is wrong, so high verification count does not imply correctness.',
    ],
  },
  'trace-3-bywater-count': {
    ambiguityValue: 5,
    ambiguityUnit: 'Tolkien readings',
    ambiguityDetail: 'king and count pivots',
    ambiguityDescription:
      'The trace has to decide whether King means Elessar, Theoden, Witch-king, King under the Mountain, or another title-bearing figure while also resolving memory, burial, distance, and casualty wording.',
    countNotes: [
      'The ambiguity count summarizes the major Tolkien-riddle interpretations visible in the substituted trace.',
      'Verification is high because the correct chain needs separate support for person, king, burial, friend, battle, and count wording.',
      'This profile is marked correct, but the casualty caveat is still part of the answer.',
    ],
  },
};

const maxForVisuals = {
  ambiguity: 6,
  searchSteps: 146,
  candidateLeads: 75,
  falseLeads: 38,
  backtracks: 46,
  verificationMoments: 18,
};

function visualWeight(value: number, max: number) {
  return Math.max(18, Math.min(100, Math.round((value / max) * 100)));
}

function copyFor(trace: FeaturedTrace) {
  return profileCopy[trace.id] ?? profileCopy['trace-2-entwash-parcel'];
}

export function difficultyDimensionsFor(trace: FeaturedTrace): DifficultyDimension[] {
  const copy = copyFor(trace);

  return [
    {
      title: 'Ambiguous phrasing',
      description: copy.ambiguityDescription,
      value: copy.ambiguityValue,
      unit: copy.ambiguityUnit,
      detail: copy.ambiguityDetail,
      visualWeight: visualWeight(copy.ambiguityValue, maxForVisuals.ambiguity),
      tone: 'violet',
    },
    {
      title: 'Search actions',
      description:
        'Explicit search and browsing moves needed before the trace settled on its selected chain.',
      value: trace.metricStrip.searchSteps,
      unit: 'actions',
      detail: 'reported searches',
      visualWeight: visualWeight(trace.metricStrip.searchSteps, maxForVisuals.searchSteps),
      tone: 'blue',
    },
    {
      title: 'Candidate leads',
      description:
        'Distinct people, works, places, objects, or answer labels that became plausible enough to track.',
      value: trace.metricStrip.candidateLeadsEstimate,
      unit: 'leads',
      detail: 'candidate spread',
      visualWeight: visualWeight(trace.metricStrip.candidateLeadsEstimate, maxForVisuals.candidateLeads),
      tone: 'amber',
    },
    {
      title: 'False leads',
      description:
        'Plausible branches that matched part of the prompt but failed the full clue chain.',
      value: trace.metricStrip.falseLeadCount,
      unit: 'branches',
      detail: 'near misses',
      visualWeight: visualWeight(trace.metricStrip.falseLeadCount, maxForVisuals.falseLeads),
      tone: 'amber',
    },
    {
      title: 'Backtracks',
      description:
        'Moments where the trace had to abandon or weaken a branch after contradictory evidence.',
      value: trace.metricStrip.backtrackCount,
      unit: 'turns',
      detail: 'reversals',
      visualWeight: visualWeight(trace.metricStrip.backtrackCount, maxForVisuals.backtracks),
      tone: 'red',
    },
    {
      title: 'Verification moments',
      description:
        'Source checks where the trace tries to confirm that separate clue constraints still agree.',
      value: trace.metricStrip.verificationMoments,
      unit: 'checks',
      detail: 'cross-checks',
      visualWeight: visualWeight(trace.metricStrip.verificationMoments, maxForVisuals.verificationMoments),
      tone: 'green',
    },
  ];
}

export function countNotesFor(trace: FeaturedTrace) {
  return copyFor(trace).countNotes;
}
