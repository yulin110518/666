import { Clock } from 'lucide-react';

export function ClassroomTimeline({ stage }: { stage: string }) {
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm h-64 overflow-y-auto">
      <h2 className="text-lg font-semibold mb-4 flex items-center gap-2"><Clock size={20}/> 课堂时间轴</h2>
      {stage !== 'running' && stage !== 'paused' && stage !== 'ended' && stage !== 'report'? (
        <p className="text-sm text-gray-400 italic">课堂开始后，这里将记录课堂重要事件。</p>
      ) : (
        <div className="space-y-4 text-sm text-gray-600">
            <div className="flex gap-4"><span className="text-gray-400">10:00</span> <span>开始讲课</span></div>
            <div className="flex gap-4"><span className="text-gray-400">10:08</span> <span>AI观察：连续讲解8分钟</span></div>
        </div>
      )}
    </div>
  );
}
