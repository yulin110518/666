import { BookOpen } from 'lucide-react';

export function ClassSummary({ stage }: { stage: string }) {
  return (
    <div className={`bg-white p-6 rounded-xl border border-gray-200 shadow-sm ${stage === 'report' ? '' : 'opacity-50'}`}>
      <h2 className="text-lg font-semibold mb-4 flex items-center gap-2"><BookOpen size={20}/> 课堂总结</h2>
      {stage !== 'report' ? (
        <p className="text-sm text-gray-400 italic">课堂结束后生成。</p>
      ) : (
        <div className="space-y-2 text-sm text-gray-600">
          <p><strong>本节完成：</strong> 导数定义</p>
          <p><strong>学生理解：</strong> 85%</p>
          <p><strong>教师建议：</strong> 增加几何可视化</p>
        </div>
      )}
    </div>
  );
}
