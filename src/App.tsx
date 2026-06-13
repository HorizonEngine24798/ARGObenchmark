import { useMemo, useState } from 'react';
import { DifficultyOverview } from './components/difficulty/DifficultyOverview';
import { Hero } from './components/hero/Hero';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { Leaderboard } from './components/leaderboard/Leaderboard';
import { DatasetSection } from './components/methodology/DatasetSection';
import { Methodology } from './components/methodology/Methodology';
import { FeaturedTraceExplorer } from './components/trace/FeaturedTraceExplorer';
import { defaultTrace, traceSet } from './data/traceSet';

export default function App() {
  const [selectedTraceId, setSelectedTraceId] = useState(defaultTrace.id);
  const selectedTrace = useMemo(
    () => traceSet.find((trace) => trace.id === selectedTraceId) ?? defaultTrace,
    [selectedTraceId],
  );

  return (
    <div className="min-h-screen bg-bench-ink text-bench-text">
      <Header />
      <main>
        <Hero selectedTrace={selectedTrace} traces={traceSet} onSelectTrace={setSelectedTraceId} />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Leaderboard />
          <DifficultyOverview trace={selectedTrace} traces={traceSet} onSelectTrace={setSelectedTraceId} />
          <FeaturedTraceExplorer selectedTrace={selectedTrace} onSelectTrace={setSelectedTraceId} traces={traceSet} />
          <Methodology selectedTrace={selectedTrace} />
          <DatasetSection selectedTrace={selectedTrace} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
