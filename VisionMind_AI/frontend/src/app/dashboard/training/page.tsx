"use client";

import React, { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Activity, Cpu, Database, Save } from 'lucide-react';

export default function ModelTrainingPage() {
  const [metrics, setMetrics] = useState<any[]>([]);
  const [currentEpoch, setCurrentEpoch] = useState(0);

  useEffect(() => {
    // Simulate fetching training logs
    const generateMetrics = () => {
      let data = [];
      let loss = 2.5;
      let acc = 40.0;
      for(let i=0; i<=50; i++) {
        data.push({
          epoch: i,
          loss: loss.toFixed(3),
          accuracy: acc.toFixed(1),
          val_accuracy: (acc - (Math.random() * 5)).toFixed(1)
        });
        loss = loss * 0.95 - (Math.random() * 0.05);
        acc = acc + (100 - acc) * 0.1 + (Math.random() * 2 - 1);
      }
      return data;
    };
    
    setMetrics(generateMetrics());
    
    const interval = setInterval(() => {
      setCurrentEpoch(prev => (prev < 50 ? prev + 1 : prev));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const visibleData = metrics.slice(0, currentEpoch + 1);
  const currentStats = visibleData[visibleData.length - 1] || { loss: "0.000", accuracy: "0.0", val_accuracy: "0.0" };

  return (
    <div className="p-10 max-w-7xl mx-auto h-full flex flex-col">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-4xl font-bold text-white tracking-tight mb-2">Model Training Center</h1>
          <p className="text-slate-400">Live telemetry for ResNet-50 Fine-Tuning (Job ID: #TR-9902X)</p>
        </div>
        <button className="px-6 py-2.5 rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/30 hover:bg-teal-500/20 font-bold flex items-center gap-2 transition-all">
          <Save className="w-4 h-4" /> Save Checkpoint
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="vision-panel p-6 rounded-2xl border-teal-500/30 bg-teal-500/5">
          <div className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-2"><Activity className="w-4 h-4 text-teal-400" /> Epoch Progress</div>
          <div className="text-4xl font-black text-white">{currentEpoch} <span className="text-xl text-slate-500 font-normal">/ 50</span></div>
          <div className="w-full h-1 bg-slate-800 mt-4 rounded-full overflow-hidden">
            <div className="h-full bg-teal-500 transition-all duration-1000" style={{ width: `${(currentEpoch / 50) * 100}%` }} />
          </div>
        </div>
        <div className="vision-panel p-6 rounded-2xl border-emerald-500/30 bg-emerald-500/5">
          <div className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-2"><Database className="w-4 h-4 text-emerald-400" /> Validation Accuracy</div>
          <div className="text-4xl font-black text-white">{currentStats.val_accuracy}%</div>
          <div className="text-sm text-emerald-400 mt-2">Target: 95.0%</div>
        </div>
        <div className="vision-panel p-6 rounded-2xl">
          <div className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Training Loss</div>
          <div className="text-4xl font-black text-white">{currentStats.loss}</div>
        </div>
        <div className="vision-panel p-6 rounded-2xl">
          <div className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-2"><Cpu className="w-4 h-4 text-purple-400" /> Compute Node</div>
          <div className="text-lg font-bold text-white">4x NVIDIA H100</div>
          <div className="text-sm text-slate-400 mt-1">GPU Util: 98%</div>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-[400px]">
        <div className="vision-panel p-8 rounded-3xl flex flex-col">
          <h3 className="text-xl font-bold text-white mb-6">Accuracy Progression</h3>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={visibleData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorAcc" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="epoch" stroke="rgba(255,255,255,0.3)" tick={{fill: 'rgba(255,255,255,0.5)'}} />
                <YAxis domain={[0, 100]} stroke="rgba(255,255,255,0.3)" tick={{fill: 'rgba(255,255,255,0.5)'}} />
                <Tooltip contentStyle={{ backgroundColor: '#020617', borderColor: 'rgba(16,185,129,0.3)', borderRadius: '12px' }} />
                <Area type="monotone" dataKey="accuracy" name="Train Acc" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorAcc)" />
                <Line type="monotone" dataKey="val_accuracy" name="Val Acc" stroke="#3b82f6" strokeWidth={2} strokeDasharray="5 5" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="vision-panel p-8 rounded-3xl flex flex-col">
          <h3 className="text-xl font-bold text-white mb-6">Loss Curve</h3>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={visibleData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="epoch" stroke="rgba(255,255,255,0.3)" tick={{fill: 'rgba(255,255,255,0.5)'}} />
                <YAxis stroke="rgba(255,255,255,0.3)" tick={{fill: 'rgba(255,255,255,0.5)'}} />
                <Tooltip contentStyle={{ backgroundColor: '#020617', borderColor: 'rgba(239,68,68,0.3)', borderRadius: '12px' }} />
                <Line type="monotone" dataKey="loss" name="Cross Entropy Loss" stroke="#ef4444" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
