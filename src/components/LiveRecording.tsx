import { Mic } from 'lucide-react';

export function LiveRecording({ stage }: { stage: string }) {
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm h-64 flex flex-col">
      <h2 className="text-lg font-semibold flex items-center gap-2 mb-4">
        <Mic size={20} className={stage === 'running' ? "text-blue-500 animate-pulse" : "text-gray-400"} /> 课堂实时记录
      </h2>
      <div className="flex-1 overflow-y-auto text-sm text-gray-600 space-y-2">
        {stage !== 'running' && stage !== 'paused' && stage !== 'ended' && stage !== 'report' ? (
          <p className="text-gray-400 italic">课堂开始后，系统将记录教师讲授内容、课堂提问、学生互动和重要教学节点。</p>
        ) : (
          <>
            <p>老师：接下来我们看导数的几何意义...</p>
            <p className="text-gray-400">系统：正在分析微积分定义...</p>
          </>
        )}
      </div>
    </div>
  );
}
