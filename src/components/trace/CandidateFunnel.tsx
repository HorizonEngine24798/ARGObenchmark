import { ArrowDown } from 'lucide-react';
import type { CandidateFunnelStage, TraceAnswerStatus } from '../../data/types';
import { cn } from '../../utils/cn';

type CandidateFunnelProps = {
  stages: CandidateFunnelStage[];
  answerStatus: TraceAnswerStatus;
};

export function CandidateFunnel({ stages, answerStatus }: CandidateFunnelProps) {
  const finalIsWrong = answerStatus === 'incorrect';

  return (
    <div>
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white">Candidate funnel</h3>
          <p className="mt-1 text-sm text-slate-400">
            {finalIsWrong
              ? 'How broad interpretations collapse into one trace-built chain, even when that chain is wrong.'
              : 'How broad interpretations collapse into a trace-built chain that survives verification.'}
          </p>
        </div>
      </div>

      <div className="grid gap-6">
        {stages.map((stage, index) => {
          const finalStage = index === stages.length - 1;
          return (
            <div
              key={stage.stageName}
              className={cn(
                'relative rounded-lg border p-4 md:p-5',
                finalStage && finalIsWrong && 'border-orange-400/40 bg-orange-500/10 shadow-[0_0_30px_rgba(251,146,60,0.16)]',
                finalStage && !finalIsWrong && 'border-emerald-400/40 bg-emerald-500/10 shadow-[0_0_30px_rgba(34,197,94,0.16)]',
                !finalStage && 'border-white/10 bg-white/[0.03]',
              )}
            >
              {index < stages.length - 1 ? (
                <ArrowDown
                  aria-hidden="true"
                  className="absolute -bottom-5 left-1/2 h-5 w-5 -translate-x-1/2 text-slate-500"
                />
              ) : null}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-mono text-xs text-slate-500 tabular-nums">0{index + 1}</div>
                  <h4 className="mt-1 text-sm font-semibold text-white">{stage.stageName}</h4>
                </div>
                {finalStage ? (
                  <span
                    className={cn(
                      'rounded-md border px-2 py-1 text-xs',
                      finalIsWrong
                        ? 'border-orange-400/30 bg-orange-500/10 text-orange-200'
                        : 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200',
                    )}
                  >
                    {finalIsWrong ? 'wrong' : 'correct'}
                  </span>
                ) : null}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {stage.candidates.slice(0, finalStage ? 8 : 7).map((candidate) => (
                  <span key={candidate} className="rounded-md border border-white/10 bg-slate-950/60 px-2 py-1 text-xs leading-5 text-slate-200">
                    {candidate}
                  </span>
                ))}
              </div>

              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <p className="text-xs leading-5 text-slate-400">{stage.whyTheyEntered}</p>
                <p className="border-t border-white/10 pt-3 text-xs leading-5 text-slate-400 md:border-l md:border-t-0 md:pl-4 md:pt-0">
                  {stage.whyTheySurvivedOrFailed}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
