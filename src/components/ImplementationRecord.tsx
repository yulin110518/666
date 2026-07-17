import { ClipboardList } from 'lucide-react';

export function ImplementationRecord({ stage }: { stage: string }) {
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm h-64 flex flex-col">
      <h2 className="text-lg font-semibold flex items-center gap-2 mb-4"><ClipboardList size={20} /> 课堂实施记录</h2>
      {stage === 'prep' ? (
        <p className="text-sm text-gray-400 italic">课堂开始后，这里将记录老师采取的教学行动，以及行动前后的课堂变化。</p>
      ) : (
        <div className="text-sm text-gray-600 space-y-2">
            <p>10:18 老师采用了“几何直观图示”建议</p>
            <p>10:20 学生理解率小幅提升</p>
        </div>
      )}
    </div>
  );
}
