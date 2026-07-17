import { useState, useEffect } from 'react';
import { WelcomeScreen } from './components/WelcomeScreen';
import { ClassCreation } from './components/ClassCreation';
import { SeatingEditor } from './components/SeatingEditor';
import { DashboardHeader } from './components/DashboardHeader';
import { LiveRecording } from './components/LiveRecording';
import { Cockpit } from './components/Cockpit';
import { Heatmap } from './components/Heatmap';
import { AICards } from './components/AICards';
import { Timeline } from './components/Timeline';
import { Summary } from './components/Summary';
import { ImplementationRecord } from './components/ImplementationRecord';

type Stage = 'welcome' | 'setup' | 'seat_prep' | 'prep' | 'running' | 'paused' | 'ended' | 'report';

export default function App() {
  const [stage, setStage] = useState<Stage>('welcome');
  const [metrics, setMetrics] = useState({ understanding: 0, focus: 0, interaction: 0 });

  useEffect(() => {
    if (stage === 'running') {
      const interval = setInterval(() => {
        setMetrics(prev => ({
          understanding: Math.min(100, Math.max(0, prev.understanding + (Math.random() - 0.4) * 5)),
          focus: Math.min(100, Math.max(0, prev.focus + (Math.random() - 0.4) * 3)),
          interaction: prev.interaction + (Math.random() > 0.8 ? 1 : 0)
        }));
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [stage]);

  if (stage === 'welcome') return <WelcomeScreen onNext={() => setStage('setup')} />;
  if (stage === 'setup') return <ClassCreation onStart={() => setStage('seat_prep')} />;
  if (stage === 'seat_prep') return <div className="p-6"><SeatingEditor onSave={() => setStage('prep')} /></div>;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <DashboardHeader stage={stage} metrics={metrics} onStart={() => setStage('running')} onEnd={() => setStage('ended')} />
      <main className="p-6 grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <LiveRecording stage={stage} />
          <Cockpit stage={stage} metrics={metrics} />
          <Heatmap stage={stage} />
        </div>
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <AICards stage={stage} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Timeline stage={stage} />
            <Summary isEnded={stage === 'ended'} />
            <ImplementationRecord stage={stage} />
          </div>
        </div>
      </main>
    </div>
  );
}
