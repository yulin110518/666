export function Heatmap({ stage }: { stage: string }) {
  const grid = stage === 'running' || stage === 'paused' || stage === 'ended' || stage === 'report'
    ? Array(16).fill(0).map(() => Math.random() > 0.8 ? 'bg-red-400' : Math.random() > 0.5 ? 'bg-yellow-400' : 'bg-green-400')
    : Array(16).fill('bg-gray-200');

  const legend = [
    { label: '认真听课', color: 'bg-green-400' },
    { label: '走神', color: 'bg-yellow-400' },
    { label: '心不在焉', color: 'bg-red-400' },
    { label: '暂无数据', color: 'bg-gray-200' }
  ];
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
      <h2 className="text-lg font-semibold mb-4 flex justify-between">
        课堂专注力热力图 
        {stage === 'prep' && <button className='text-xs font-normal text-blue-600 hover:underline'>编辑座位图</button>}
      </h2>
      <div className="flex gap-4">
        <div className="grid grid-cols-4 gap-2 w-32">
          {grid.map((color, i) => <div key={i} className={`h-6 rounded ${color}`} title={`学生 ${i+1}`} />)}
        </div>
        <div className="text-xs space-y-1">
          {legend.map(l => <div key={l.label} className="flex items-center gap-2"><div className={`w-3 h-3 rounded ${l.color}`} /> {l.label}</div>)}
        </div>
      </div>
      <div className="mt-4 text-xs text-gray-400">点击颜色查看学生状态详情 [模拟功能]</div>
    </div>
  );
}
