"use client";

import React, { useEffect, useState } from 'react';
import { Users, FileUp, Trophy, Clock, ArrowUpRight, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const [metrics, setMetrics] = useState<any>(null);
  const [candidates, setCandidates] = useState<any[]>([]);

  useEffect(() => {
    fetch('http://localhost:8001/api/analytics')
      .then(res => res.json())
      .then(data => setMetrics(data))
      .catch(console.error);
      
    fetch('http://localhost:8001/api/candidates')
      .then(res => res.json())
      .then(data => setCandidates(data.candidates.slice(0, 5)))
      .catch(console.error);
  }, []);

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Overview</h1>
        <p className="text-slate-400">Welcome back. Here's your recruitment pipeline at a glance.</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {[
          { label: "Total Candidates", value: metrics?.total_candidates || "-", icon: Users, color: "text-blue-400", bg: "bg-blue-500/10", trend: "+12% this week" },
          { label: "Screened Resumes", value: metrics?.screened || "-", icon: FileUp, color: "text-purple-400", bg: "bg-purple-500/10", trend: "+8% this week" },
          { label: "Top Matches (>85%)", value: metrics?.top_matches || "-", icon: Trophy, color: "text-amber-400", bg: "bg-amber-500/10", trend: "+3 new today" },
          { label: "Avg Match Score", value: metrics ? `${metrics.avg_match_score}%` : "-", icon: TrendingUp, color: "text-teal-400", bg: "bg-teal-500/10", trend: "+2.4% vs last mo" },
        ].map((kpi, i) => (
          <div key={i} className="glass-panel p-6 rounded-2xl border border-white/5 relative overflow-hidden group hover:border-white/10 transition-colors">
            <div className="flex justify-between items-start mb-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${kpi.bg}`}>
                <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-600 group-hover:text-slate-400 transition-colors" />
            </div>
            <div className="text-3xl font-bold text-white mb-1">{kpi.value}</div>
            <div className="text-sm text-slate-400 mb-2">{kpi.label}</div>
            <div className="text-xs text-green-400 font-medium">{kpi.trend}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Candidates Table */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border border-white/5">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-white">Recent Top Matches</h2>
            <Link href="/dashboard/candidates" className="text-sm text-indigo-400 hover:text-indigo-300 font-medium">View All</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/5 text-xs uppercase tracking-wider text-slate-500">
                  <th className="pb-3 font-medium">Candidate</th>
                  <th className="pb-3 font-medium">Role</th>
                  <th className="pb-3 font-medium">Match Score</th>
                  <th className="pb-3 font-medium">Tier</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {candidates.map((c) => (
                  <tr key={c.id} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-300">
                          {c.name.split(' ').map((n: string) => n[0]).join('')}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-white group-hover:text-indigo-300 transition-colors">
                            <Link href={`/dashboard/candidates/${c.id}`}>{c.name}</Link>
                          </div>
                          <div className="text-xs text-slate-500">{c.experience_years} yrs exp</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 text-sm text-slate-400">{c.title}</td>
                    <td className="py-4">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-white">{c.match_score}%</span>
                        <div className="w-16 h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${c.match_score >= 85 ? 'bg-green-400' : c.match_score >= 70 ? 'bg-indigo-400' : 'bg-amber-400'}`}
                            style={{ width: `${c.match_score}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                        c.tier === 'Excellent' ? 'tier-excellent' : 
                        c.tier === 'Strong' ? 'tier-strong' : 
                        c.tier === 'Moderate' ? 'tier-moderate' : 'tier-weak'
                      }`}>
                        {c.tier}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* AI Action Card */}
        <div className="glass-panel p-6 rounded-2xl border border-indigo-500/20 bg-gradient-to-b from-indigo-500/10 to-transparent relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none" />
          
          <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center mb-6 border border-indigo-500/30">
            <Clock className="w-6 h-6 text-indigo-400" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Hiring Velocity</h3>
          <p className="text-sm text-slate-400 mb-6 leading-relaxed">
            TalentMind AI has saved your team approximately <span className="text-white font-medium">{metrics?.time_saved_hours || 0} hours</span> of manual resume screening this month.
          </p>
          
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-black/40 border border-white/5">
              <div className="text-xs text-slate-500 mb-1">Screening Accuracy</div>
              <div className="text-2xl font-bold text-white">{metrics?.screening_accuracy || 0}%</div>
            </div>
            
            <Link href="/dashboard/screening" className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium flex items-center justify-center gap-2 transition-colors shadow-[0_0_15px_rgba(99,102,241,0.3)] text-sm">
              <FileUp className="w-4 h-4" /> Upload New Resumes
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
