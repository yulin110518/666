import { ClipboardList } from 'lucide-react';
import { Action } from '../types';

export function TeachingRecord({ actions, stage }: { actions: Action[], stage: string }) {
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm h-64 flex flex-col">
      <h2 className="text-lg font-semibold flex items-center gap-2 mb-4"><ClipboardList size={20} /> 课堂实施记录</h2>
      {stage !== 'running' && stage !== 'paused' && stage !== 'ended' ? (
        <p className="text-sm text-gray-400 italic">课堂开始后，这里将记录老师采取的教学行动，以及行动前后的课堂变化。</p>
      ) : (
        <div className="text-sm text-gray-600 space-y-2 overflow-y-auto">
            {actions.length === 0 ? <p className="text-gray-400">正在记录课堂行动...</p> : actions.map(a => (
              <p key={a.id}>{a.time} {a.description}</p>
            ))}
        </div>
      )}
    </div>
  );
}
