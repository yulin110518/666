import { Activity } from 'lucide-react';

export function Cockpit({ stage, metrics }: { stage: string, metrics: any }) {
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
      <h2 className="text-lg font-semibold mb-4 flex items-center gap-2"><Activity size={20} /> 课堂驾驶舱</h2>
      {stage !== 'running' && stage !== 'paused' && stage !== 'ended' && stage !== 'report' ? (
        <p className="text-sm text-gray-400 italic">课堂开始后，这里将集中显示课堂理解度、专注度、节奏、互动和风险状态。</p>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-50 p-4 rounded-lg text-center"><div className="text-xs text-gray-500 mb-1">健康度</div><div className="text-lg font-bold text-blue-600">{Math.round(metrics.understanding)}%</div></div>
          <div className="bg-gray-50 p-4 rounded-lg text-center"><div className="text-xs text-gray-500 mb-1">节奏</div><div className="text-lg font-bold text-blue-600">{Math.round(metrics.focus)}%</div></div>
        </div>
      )}
    </div>
  );
}
