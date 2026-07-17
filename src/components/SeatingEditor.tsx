import { useState } from 'react';

export const SeatingEditor = ({ onSave }: { onSave: (config: any) => void }) => {
  const [config, setConfig] = useState({ rows: 4, cols: 4 });
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
      <h3 className="font-semibold text-lg">编辑座位图</h3>
      <div className="flex gap-4">
        <input type="number" className="p-2 border rounded" value={config.rows} onChange={e => setConfig({...config, rows: parseInt(e.target.value)})} />
        <input type="number" className="p-2 border rounded" value={config.cols} onChange={e => setConfig({...config, cols: parseInt(e.target.value)})} />
      </div>
      <button onClick={() => onSave(config)} className="bg-gray-900 text-white px-4 py-2 rounded-lg">保存座位图</button>
    </div>
  );
};
