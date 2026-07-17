import { Activity, Clock, Zap } from 'lucide-react';

export function DashboardHeader({ stage, metrics, onStart, onEnd }: { stage: string, metrics: any, onStart: () => void, onEnd: () => void }) {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">高等数学 · 班级101</h1>
        <div className="flex gap-4 text-xs text-gray-500 mt-1">
          <span>{stage === 'running' ? '00:24:00' : '等待开始'}</span>
          <span className="flex items-center gap-1 text-gray-500 font-medium">{stage === 'running' ? <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> : ''} {stage === 'running' ? '正在进行' : '课前准备'}</span>
        </div>
      </div>
      <div className="flex items-center gap-8">
        <Metric title="理解率" value={stage === 'running' ? `${Math.round(metrics.understanding)}%` : '--'} />
        <Metric title="专注度" value={stage === 'running' ? `${Math.round(metrics.focus)}%` : '--'} />
        {stage === 'prep' && <button onClick={onStart} className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold">开始课堂</button>}
        {stage === 'running' && <button onClick={onEnd} className="bg-red-50 text-red-600 px-4 py-2 rounded-lg font-semibold hover:bg-red-100">结束课堂</button>}
      </div>
    </header>
  );
}

function Metric({ title, value }: { title: string; value: string }) {
  return <div className="text-center"><div className="text-xs text-gray-400">{title}</div><div className="text-xl font-bold text-gray-900">{value}</div></div>;
}
