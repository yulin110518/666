export const WelcomeScreen = ({ onNext }: { onNext: () => void }) => (
  <div className="min-h-screen bg-white flex items-center justify-center p-6">
    <div className="max-w-3xl text-center space-y-10">
      <div className="space-y-4">
        <h1 className="text-6xl font-bold tracking-tighter text-gray-900">AI教学伙伴</h1>
        <p className="text-2xl text-gray-500 font-light">Classroom AI</p>
      </div>
      
      <p className="text-xl text-gray-700 leading-relaxed">
        每位老师，都值得拥有一位懂课堂的AI助教。<br />
        我们致力于帮助教师观察课堂、理解学生、优化教学，<br />
        而非替代教师。这是您的教学副驾驶，陪伴您成长。
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
        {[
          { title: "课堂观察引擎", desc: "实时记录教学事件，分析互动与节奏" },
          { title: "智能学情诊断", desc: "可视化理解热力图，精准定位学习难点" },
          { title: "教学优化建议", desc: "基于课堂数据的专业教学改进建议" },
          { title: "教学复盘助手", desc: "课堂结束后自动生成完整教学报告" }
        ].map(item => (
          <div key={item.title} className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
            <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
            <p className="text-sm text-gray-600">{item.desc}</p>
          </div>
        ))}
      </div>
      
      <button 
        onClick={onNext} 
        className="bg-gray-900 text-white px-10 py-5 rounded-full text-lg font-semibold hover:bg-gray-800 transition shadow-lg"
      >
        开启您的课堂辅助之旅
      </button>
    </div>
  </div>
);
