import { BookOpen } from 'lucide-react';

export function Summary({ isEnded }: { isEnded: boolean }) {
  return (
    <div className={`bg-white p-6 rounded-xl border border-gray-200 shadow-sm ${isEnded ? '' : 'cursor-pointer'}`}>
      <h2 className="text-lg font-semibold mb-4 flex items-center gap-2"><BookOpen size={20}/> {isEnded ? '课堂报告' : '课堂总结'}</h2>
      <div className="space-y-3 text-sm text-gray-600">
        <p><strong>重点：</strong> 导数的几何定义</p>
        <p><strong>易错点：</strong> 链式法则计算</p>
        {isEnded && (
          <>
            <p><strong>课堂亮点：</strong> 互动提升明显</p>
            <p><strong>学生疑问：</strong> 切线与导数关系</p>
            <p><strong>教师建议：</strong> 增加几何互动</p>
          </>
        )}
      </div>
    </div>
  );
}
