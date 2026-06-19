"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Search, Filter, Briefcase, GraduationCap } from 'lucide-react';

export default function CandidatesPage() {
  const [candidates, setCandidates] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    fetch('http://localhost:8001/api/candidates')
      .then(res => res.json())
      .then(data => setCandidates(data.candidates))
      .catch(console.error);
  }, []);

  const filtered = candidates.filter(c => {
    if (filter !== "All" && c.tier !== filter) return false;
    if (search && !c.name.toLowerCase().includes(search.toLowerCase()) && !c.skills.some((s:string) => s.toLowerCase().includes(search.toLowerCase()))) return false;
    return true;
  });

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex items-end justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Candidates</h1>
          <p className="text-slate-400">View and analyze all screened candidates in your pipeline.</p>
        </div>
      </div>

      <div className="flex items-center gap-4 mb-8">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input 
            type="text" 
            placeholder="Search by name or skill..." 
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-[#18181b] border border-white/5 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500/50 transition-colors placeholder:text-slate-500 text-slate-300"
          />
        </div>
        <div className="flex items-center gap-2">
          {["All", "Excellent", "Strong", "Moderate", "Weak"].map(t => (
            <button 
              key={t}
              onClick={() => setFilter(t)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${filter === t ? 'bg-indigo-600 text-white' : 'bg-white/5 text-slate-400 hover:bg-white/10'}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(c => (
          <Link key={c.id} href={`/dashboard/candidates/${c.id}`} className="block">
            <div className="glass-panel rounded-2xl border border-white/5 p-6 hover:border-indigo-500/30 hover:bg-white/[0.04] transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-sm font-bold text-slate-300">
                    {c.name.split(' ').map((n: string) => n[0]).join('')}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white group-hover:text-indigo-300 transition-colors">{c.name}</h3>
                    <p className="text-xs text-slate-400">{c.title}</p>
                  </div>
                </div>
                <div className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  c.tier === 'Excellent' ? 'tier-excellent' : 
                  c.tier === 'Strong' ? 'tier-strong' : 
                  c.tier === 'Moderate' ? 'tier-moderate' : 'tier-weak'
                }`}>
                  {c.match_score}% Match
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <Briefcase className="w-4 h-4 text-slate-500" /> {c.experience_years} yrs at {c.company}
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <GraduationCap className="w-4 h-4 text-slate-500" /> {c.education.degree}, {c.education.university}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 mt-auto">
                {c.skills.slice(0, 4).map((s: string, idx: number) => (
                  <span key={idx} className="px-2 py-1 rounded-md bg-white/5 text-xs text-slate-300 border border-white/5">
                    {s}
                  </span>
                ))}
                {c.skills.length > 4 && (
                  <span className="px-2 py-1 rounded-md bg-white/5 text-xs text-slate-500 border border-white/5">
                    +{c.skills.length - 4}
                  </span>
                )}
              </div>
            </div>
          </Link>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full py-12 text-center text-slate-500">
            No candidates found matching your criteria.
          </div>
        )}
      </div>
    </div>
  );
}
