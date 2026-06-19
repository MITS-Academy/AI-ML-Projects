"use client";

import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const usageData = [
  { name: 'Mon', queries: 400, tokens: 2400 },
  { name: 'Tue', queries: 300, tokens: 1398 },
  { name: 'Wed', queries: 200, tokens: 9800 },
  { name: 'Thu', queries: 278, tokens: 3908 },
  { name: 'Fri', queries: 189, tokens: 4800 },
  { name: 'Sat', queries: 239, tokens: 3800 },
  { name: 'Sun', queries: 349, tokens: 4300 },
];

const modelData = [
  { name: 'GPT-4 Omni', usage: 60 },
  { name: 'Claude 3 Opus', usage: 25 },
  { name: 'Llama 3 Local', usage: 15 },
];

export default function AnalyticsPage() {
  const [mounted, setMounted] = useState(false);
  const [metrics, setMetrics] = useState({ total_queries: 0, active_users: 0, token_usage: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setMounted(true);
    fetch('http://localhost:8001/api/analytics')
      .then(res => res.json())
      .then(data => {
        setMetrics(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch analytics:", err);
        setLoading(false);
      });
  }, []);
  
  if (!mounted) return null;

  return (
    <div className="p-8 max-w-7xl mx-auto w-full h-full overflow-y-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Usage Analytics</h1>
        <p className="text-slate-400 mb-6">Monitor token consumption, query volume, and model preference.</p>
        
        {/* Real-time backend metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="glass-panel p-6 rounded-2xl border border-white/5">
            <h4 className="text-slate-400 text-sm mb-1">Total Queries</h4>
            <div className="text-3xl font-bold text-white">{loading ? '...' : metrics.total_queries.toLocaleString()}</div>
          </div>
          <div className="glass-panel p-6 rounded-2xl border border-white/5">
            <h4 className="text-slate-400 text-sm mb-1">Active Users</h4>
            <div className="text-3xl font-bold text-white">{loading ? '...' : metrics.active_users.toLocaleString()}</div>
          </div>
          <div className="glass-panel p-6 rounded-2xl border border-white/5">
            <h4 className="text-slate-400 text-sm mb-1">Token Usage</h4>
            <div className="text-3xl font-bold text-purple-400">{loading ? '...' : metrics.token_usage.toLocaleString()}</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        
        {/* Token Usage Chart */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-3xl border border-white/5">
          <h3 className="text-lg font-semibold mb-6">Token Consumption (Millions)</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={usageData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorTokens" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#52525b" />
                <YAxis stroke="#52525b" />
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <Tooltip contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '8px' }} />
                <Area type="monotone" dataKey="tokens" stroke="#a855f7" fillOpacity={1} fill="url(#colorTokens)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Model Usage Bar Chart */}
        <div className="glass-panel p-6 rounded-3xl border border-white/5">
          <h3 className="text-lg font-semibold mb-6">Model Distribution (%)</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={modelData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#52525b" tick={{fontSize: 12}} />
                <YAxis stroke="#52525b" />
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <Tooltip contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '8px' }} cursor={{fill: '#27272a'}} />
                <Bar dataKey="usage" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}
