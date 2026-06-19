"use client";

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Database, Filter } from 'lucide-react';

export default function AnalyticsCenterPage() {
  const datasetDistribution = [
    { name: 'Cats', count: 12500, fill: '#2dd4bf' },
    { name: 'Dogs', count: 14200, fill: '#34d399' },
    { name: 'Vehicles', count: 9800, fill: '#10b981' },
    { name: 'X-Rays', count: 5400, fill: '#059669' },
    { name: 'Landscapes', count: 18300, fill: '#047857' },
    { name: 'Faces', count: 22100, fill: '#064e3b' },
  ];

  return (
    <div className="p-10 max-w-7xl mx-auto h-full flex flex-col">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold text-white tracking-tight mb-2">Analytics Center</h1>
          <p className="text-slate-400">Deep dive into your visual datasets and class distributions.</p>
        </div>
        <button className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium border border-white/10 flex items-center gap-2">
          <Filter className="w-4 h-4" /> Filter Dataset
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="vision-panel p-6 rounded-2xl flex items-center gap-6">
          <div className="w-14 h-14 rounded-full bg-teal-500/20 flex items-center justify-center">
            <Database className="w-6 h-6 text-teal-400" />
          </div>
          <div>
            <div className="text-sm font-bold text-slate-400 uppercase tracking-wider">Total Images</div>
            <div className="text-3xl font-black text-white">82,300</div>
          </div>
        </div>
        
        <div className="vision-panel p-6 rounded-2xl flex items-center gap-6">
          <div className="w-14 h-14 rounded-full bg-blue-500/20 flex items-center justify-center">
            <span className="text-2xl font-black text-blue-400">6</span>
          </div>
          <div>
            <div className="text-sm font-bold text-slate-400 uppercase tracking-wider">Total Classes</div>
            <div className="text-3xl font-black text-white">Categories</div>
          </div>
        </div>

        <div className="vision-panel p-6 rounded-2xl flex items-center gap-6">
           <div className="w-14 h-14 rounded-full bg-red-500/20 flex items-center justify-center">
            <span className="text-2xl font-black text-red-400">!</span>
          </div>
          <div>
            <div className="text-sm font-bold text-slate-400 uppercase tracking-wider">Imbalance Warning</div>
            <div className="text-lg font-bold text-white">X-Rays underrepresented</div>
          </div>
        </div>
      </div>

      <div className="vision-panel p-8 rounded-3xl flex-1 min-h-[400px] flex flex-col">
        <h3 className="text-xl font-bold text-white mb-6">Class Distribution</h3>
        <div className="flex-1 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={datasetDistribution} layout="vertical" margin={{ top: 0, right: 30, left: 20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
              <XAxis type="number" stroke="rgba(255,255,255,0.3)" tick={{fill: 'rgba(255,255,255,0.5)'}} />
              <YAxis dataKey="name" type="category" stroke="rgba(255,255,255,0.3)" tick={{fill: 'rgba(255,255,255,0.8)', fontWeight: 600}} width={100} />
              <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: '#020617', borderColor: 'rgba(20,184,166,0.3)', borderRadius: '12px' }} />
              <Bar dataKey="count" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
