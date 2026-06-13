import { BrainCircuit } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 text-sm text-slate-400 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="inline-flex items-center gap-3">
          <span className="grid h-8 w-8 place-items-center rounded-md border border-violet-400/30 bg-violet-500/10 text-violet-200">
            <BrainCircuit aria-hidden="true" className="h-4 w-4" />
          </span>
          <span>DiabolicalBench</span>
        </div>
        <p>Prototype website. Full question set withheld to preserve benchmark integrity.</p>
      </div>
    </footer>
  );
}
