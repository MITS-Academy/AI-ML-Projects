"use client";

import React, { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Target, Activity } from 'lucide-react';

export default function AnalyticsPage() {
  const [data] = useState([
    { name: 'Mon', modelA: 11.2, modelB: 12.5 },
    { name: 'Tue', modelA: 11.5, modelB: 13.0 },
    { name: 'Wed', modelA: 12.1, modelB: 13.8 },
    { name: 'Thu', modelA: 11.8, modelB: 14.2 },
    { name: 'Fri', modelA: 12.1, modelB: 14.5 },
  ]);

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white tracking-tight mb-2">A/B Testing Center</h1>
        <p className="text-slate-400">Comparing Recommendation Ensemble A (Collaborative) vs B (Hybrid Neural).</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="glass-panel p-6 rounded-2xl flex items-center gap-6">
          <div className="w-16 h-16 rounded-full bg-blue-500/20 flex items-center justify-center">
            <Activity className="w-8 h-8 text-blue-400" />
          </div>
          <div>
            <div className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Model A CTR</div>
            <div className="text-3xl font-bold text-white">12.1%</div>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl flex items-center gap-6 border-purple-500/30 bg-purple-500/5">
          <div className="w-16 h-16 rounded-full bg-purple-500/20 flex items-center justify-center">
            <Target className="w-8 h-8 text-purple-400" />
          </div>
          <div>
            <div className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Model B CTR (Winner)</div>
            <div className="text-3xl font-bold text-white">14.5% <span className="text-green-400 text-sm ml-2">+19.8% lift</span></div>
          </div>
        </div>
      </div>

      <div className="glass-panel p-8 rounded-3xl h-[400px]">
        <h2 className="text-xl font-bold text-white mb-6">Click-Through Rate Trajectory</h2>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" />
            <YAxis stroke="rgba(255,255,255,0.5)" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#09090b', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px' }}
            />
            <Line type="monotone" dataKey="modelA" name="Model A" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} />
            <Line type="monotone" dataKey="modelB" name="Model B" stroke="#a855f7" strokeWidth={3} dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
