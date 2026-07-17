import { Clock } from 'lucide-react';

export function Timeline() {
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
      <h2 className="text-lg font-semibold mb-4 flex items-center gap-2"><Clock size={20}/> 课堂时间轴</h2>
      <div className="space-y-4 text-sm">
        <div className="flex gap-4"><span className="text-gray-400">10:00</span> <span>课程开始</span></div>
        <div className="flex gap-4"><span className="text-gray-400">10:15</span> <span className="text-orange-600">AI建议：增加互动</span></div>
        <div className="flex gap-4"><span className="text-gray-400">10:20</span> <span>互动恢复</span></div>
      </div>
    </div>
  );
}
