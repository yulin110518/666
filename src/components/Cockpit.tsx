export function Cockpit({ metrics }: { metrics: any }) {
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
      <h2 className="text-lg font-semibold mb-4">课堂驾驶舱</h2>
      <div className="grid grid-cols-2 gap-4">
        <Gauge title="健康度" value={metrics.understanding} />
        <Gauge title="节奏" value={metrics.focus} />
      </div>
    </div>
  );
}

function Gauge({ title, value }: { title: string; value: number }) {
  return (
    <div className="bg-gray-50 p-4 rounded-lg text-center">
      <div className="text-xs text-gray-500 mb-1">{title}</div>
      <div className="text-lg font-bold text-blue-600">{Math.round(value)}%</div>
    </div>
  );
}
