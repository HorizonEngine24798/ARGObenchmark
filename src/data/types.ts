export type ModelStatus = 'completed' | 'partial' | 'failed';

export type LeaderboardEntry = {
  rank: number;
  model: string;
  provider: string;
  status: ModelStatus;
  score: number;
  scoreLabel: string;
  medianTime: string;
  sourcesVisited: number;
  backtracks: number;
  citationScore?: number;
  traceSparkline: number[];
  notes: string;
};

export type BenchmarkSummary = {
  totalQuestions: number;
  totalLanguages: number;
  questionsPerLanguage: number;
  benchmarkVersion: string;
  lastUpdated: string;
  medianHumanEffort: string;
  featuredQuestionTitle: string;
  summaryStats: {
    maxDuration: string;
    maxSearches: number;
    maxCandidates: number;
    maxDomains: number;
    maxBacktracks: number;
  };
};

export type BranchOutcome = 'partial' | 'dead_end' | 'promising' | 'incorrect' | 'resolved';

export type SearchForestBranch = {
  id: string;
  label: string;
  intent: string;
  representativeQueries: string[];
  representativeDomains: string[];
  candidateIdeas: string[];
  outcome: BranchOutcome;
  difficultyReason: string;
  evidenceFromTrace: string;
};

export type CandidateFunnelStage = {
  stageName: string;
  candidates: string[];
  whyTheyEntered: string;
  whyTheySurvivedOrFailed: string;
};

export type TraceAnswerStatus = 'incorrect' | 'correct';

export type FeaturedTrace = {
  id: string;
  title: string;
  shortTitle: string;
  metricStrip: {
    duration: string;
    totalThinkingSteps: number;
    searchSteps: number;
    uniqueDomainsEstimate: number;
    searchResultMentionsEstimate: number;
    candidateLeadsEstimate: number;
    majorCandidateFamilies: string[];
    falseLeadCount: number;
    backtrackCount: number;
    verificationMoments: number;
    finalAnswer: string;
    oneSentenceDifficultyClaim: string;
  };
  searchForest: SearchForestBranch[];
  candidateFunnel: CandidateFunnelStage[];
  difficultyNarrative: string[];
  answerKey: {
    status: TraceAnswerStatus;
    modelConvergedAnswer: string;
    correctAnswer: string;
    context: string;
    sourceUrls: string[];
    explanation: string;
    evidenceChain: string[];
  };
  displayCopy: {
    headline: string;
    subheadline: string;
    metricLabels: string[];
    searchForestCallouts: string[];
    candidateFunnelCallouts: string[];
  };
};

export type TracePhase = {
  label: string;
  kind: 'search' | 'read' | 'extract' | 'verify' | 'backtrack' | 'synthesize';
  start: number;
  end: number;
  summary: string;
};

export type DifficultyDimension = {
  title: string;
  description: string;
  value: number;
  unit: string;
  detail: string;
  visualWeight: number;
  tone: 'violet' | 'blue' | 'green' | 'amber' | 'red';
};

export type FailureMode = {
  title: string;
  description: string;
  traceExample: string;
};

export type ScoringCategory = {
  label: string;
  points: number;
  description: string;
};

export type TraceCatalogEntry = {
  id: string;
  title: string;
  duration: string;
  searches: number;
  domains: number;
  candidates: number;
  backtracks: number;
  verificationSteps: number;
  status: 'solved' | 'near_miss' | 'failed';
};

export type QuestionExample = {
  title: string;
  domainCluster: string;
  difficultyTags: string[];
  requiredCapabilities: string[];
  humanEffortEstimate: string;
  modelFailurePattern: string;
};
