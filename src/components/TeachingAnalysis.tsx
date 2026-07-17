import { AlertCircle, Brain, Lightbulb } from 'lucide-react';

export function TeachingAnalysis({ stage }: { stage: string }) {
  if (stage !== 'running' && stage !== 'paused' && stage !== 'ended') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm"><div className="flex items-center gap-2 mb-2 font-semibold text-gray-700"><AlertCircle/>当前发现</div><p className="text-sm text-gray-400">等待课堂开始。</p></div>
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm"><div className="flex items-center gap-2 mb-2 font-semibold text-gray-700"><Brain/>问题分析</div><p className="text-sm text-gray-400">等待分析。</p></div>
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm"><div className="flex items-center gap-2 mb-2 font-semibold text-gray-700"><Lightbulb/>建议行动</div><p className="text-sm text-gray-400">等待课堂建议。</p></div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
        <div className="flex items-center gap-2 mb-2 font-semibold text-gray-700"><AlertCircle className="text-orange-500"/>当前发现</div>
        <p className="text-sm text-gray-600">课堂观察：教师连续讲解8分钟。<br/><span className="text-gray-400 text-xs">建议继续观察学生反馈。</span></p>
      </div>
      <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
        <div className="flex items-center gap-2 mb-2 font-semibold text-gray-700"><Brain className="text-blue-500"/>问题分析</div>
        <p className="text-sm text-gray-600"><strong>课堂现象：</strong>部分学生回答错误。<br/><strong>可能原因：</strong>前置知识混淆。<br/><span className="text-gray-400 text-xs">可信程度：中等</span></p>
      </div>
      <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
        <div className="flex items-center gap-2 mb-2 font-semibold text-gray-700"><Lightbulb className="text-yellow-500"/>建议行动</div>
        <p className="text-sm text-gray-600"><strong>观察到：</strong>讲解过快<br/><strong>建议：</strong>增加练习<br/><strong>原因：</strong>巩固知识<br/><span className="text-gray-400 text-xs">预计影响：提高掌握率</span></p>
      </div>
    </div>
  );
}
