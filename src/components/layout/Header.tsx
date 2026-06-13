import { useState } from 'react';
import { BrainCircuit, Menu, X } from 'lucide-react';
import { Button } from '../shared/Button';
import { cn } from '../../utils/cn';

const navItems = [
  { href: '#leaderboard', label: 'Leaderboard' },
  { href: '#difficulty', label: 'Difficulty' },
  { href: '#trace', label: 'Trace' },
  { href: '#methodology', label: 'Methodology' },
  { href: '#dataset', label: 'Dataset' },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" className="inline-flex items-center gap-3 text-sm font-semibold text-white">
          <span className="grid h-8 w-8 place-items-center rounded-md border border-violet-400/30 bg-violet-500/10 text-violet-200">
            <BrainCircuit aria-hidden="true" className="h-4 w-4" />
          </span>
          <span>DiabolicalBench</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button href="#leaderboard" variant="secondary" className="min-h-9 px-3 py-1.5 text-xs">
            View Results
          </Button>
        </div>

        <button
          type="button"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          className="grid h-10 w-10 place-items-center rounded-md border border-white/10 bg-white/[0.03] text-slate-100 transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 md:hidden"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
        </button>
      </div>

      <div
        className={cn(
          'border-t border-white/10 bg-slate-950/95 px-4 py-3 shadow-panel md:hidden',
          open ? 'block' : 'hidden',
        )}
      >
        <nav className="mx-auto grid max-w-7xl gap-1" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <Button href="#leaderboard" variant="primary" className="mt-2 w-full" onClick={() => setOpen(false)}>
            View Results
          </Button>
        </nav>
      </div>
    </header>
  );
}
