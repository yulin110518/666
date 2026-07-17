import { useState } from 'react';

export const ClassCreation = ({ onStart }: { onStart: (data: any) => void }) => {
  const [data, setData] = useState({ name: '高等数学', class: '班级101', duration: '90' });
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 max-w-md w-full space-y-6">
        <h2 className="text-2xl font-semibold">创建课堂</h2>
        <input className="w-full p-3 border rounded-lg" placeholder="课程名称" value={data.name} onChange={e => setData({...data, name: e.target.value})} />
        <input className="w-full p-3 border rounded-lg" placeholder="班级" value={data.class} onChange={e => setData({...data, class: e.target.value})} />
        <button onClick={() => onStart(data)} className="w-full bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700">开始上课</button>
      </div>
    </div>
  );
};
