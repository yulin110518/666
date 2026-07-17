import { AlertCircle, Brain, Lightbulb, Zap } from 'lucide-react';

export function AICards({ stage }: { stage: string }) {
  const cards = stage === 'running' ? [
    { title: "当前发现", icon: <AlertCircle className="text-orange-500" />, content: "部分学生在微积分定义处出现停顿。" },
    { title: "问题分析", icon: <Brain className="text-blue-500" />, content: "概念理解偏差，前置代数基础薄弱。" },
    { title: "建议行动", icon: <Lightbulb className="text-yellow-500" />, content: "增加几何直观图示。" },
    { title: "预计效果", icon: <Zap className="text-purple-500" />, content: "理解反馈率提升18%。" }
  ] : [
    { title: "当前发现", icon: <AlertCircle />, content: "课堂开始后，系统将识别学生理解变化和需要关注的教学现象。" },
    { title: "问题分析", icon: <Brain />, content: "发现问题后，系统将分析原因（概念、前置知识、节奏等）。" },
    { title: "建议行动", icon: <Lightbulb />, content: "结合教学内容提供讲解和提问建议。" },
    { title: "预计效果", icon: <Zap />, content: "采纳建议后，系统将持续观察课堂并评估积极效果。" }
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      {cards.map((c, i) => (
        <div key={i} className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-2 mb-2 font-semibold text-gray-700">{c.icon} {c.title}</div>
          <p className="text-sm text-gray-600">{c.content}</p>
        </div>
      ))}
    </div>
  );
}
