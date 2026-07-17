export const WelcomeScreen = ({ onNext }: { onNext: () => void }) => (
  <div className="min-h-screen bg-white flex items-center justify-center p-6">
    <div className="max-w-2xl text-center space-y-8">
      <h1 className="text-5xl font-bold tracking-tighter text-gray-900">课堂小助手</h1>
      <p className="text-xl text-gray-500">每一位老师，都值得拥有一位 AI 助教。</p>
      <div className="grid grid-cols-2 gap-4 text-left text-sm text-gray-600 bg-gray-50 p-6 rounded-2xl">
        {[
          "观察课堂状态", "分析学生理解情况", "提供教学建议", 
          "自动记录课堂过程", "自动生成课堂报告"
        ].map(item => (
          <div key={item} className="flex items-center gap-2">✓ {item}</div>
        ))}
      </div>
      <button onClick={onNext} className="bg-gray-900 text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 transition">开始使用</button>
    </div>
  </div>
);
