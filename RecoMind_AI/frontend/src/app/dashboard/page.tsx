"use client";

import React, { useEffect, useState } from 'react';
import { Network, Activity, BrainCircuit, Users } from 'lucide-react';

export default function DashboardOverview() {
  const [analytics, setAnalytics] = useState<any>(null);

  useEffect(() => {
    fetch('http://localhost:8001/api/analytics')
      .then(res => res.json())
      .then(data => setAnalytics(data))
      .catch(console.error);
  }, []);

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Platform Overview</h1>
        <p className="text-slate-400">Monitor recommendation engine performance and user engagement in real-time.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {[
          { label: "Active Users", value: analytics?.metrics?.active_users || "--", icon: Users, color: "text-blue-400", bg: "bg-blue-400/10" },
          { label: "Avg. CTR", value: analytics?.metrics?.ctr || "--", icon: Activity, color: "text-green-400", bg: "bg-green-400/10" },
          { label: "Recommendation Accuracy", value: analytics?.metrics?.accuracy || "--", icon: BrainCircuit, color: "text-purple-400", bg: "bg-purple-400/10" },
          { label: "Conversion Rate", value: analytics?.metrics?.conversion_rate || "--", icon: Network, color: "text-pink-400", bg: "bg-pink-400/10" },
        ].map((stat, i) => (
          <div key={i} className="glass-panel p-6 rounded-2xl">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${stat.bg}`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <div className="text-slate-400 text-sm font-medium mb-1">{stat.label}</div>
            <div className="text-3xl font-bold text-white tracking-tight">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-panel p-8 rounded-3xl">
          <h2 className="text-xl font-bold text-white mb-6">Engine Activity Logs</h2>
          <div className="space-y-4">
            {[
              "Model A/B Test initiated for 'Documentary' segment.",
              "Collaborative Filtering matrix updated (302ms).",
              "1,204 new user interactions processed.",
              "Hybrid Ensemble weights adjusted automatically."
            ].map((log, i) => (
              <div key={i} className="flex items-center gap-4 text-sm text-slate-300 bg-white/5 p-4 rounded-xl">
                <div className="w-2 h-2 rounded-full bg-purple-500" />
                {log}
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel p-8 rounded-3xl flex flex-col items-center justify-center text-center">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center mb-6">
            <BrainCircuit className="w-10 h-10 text-purple-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">AI Engine Status</h2>
          <p className="text-slate-400 mb-6 max-w-sm">
            The hybrid recommendation ensemble is currently running and analyzing real-time streaming events.
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 text-green-400 text-sm font-semibold">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            System Healthy
          </div>
        </div>
      </div>
    </div>
  );
}
