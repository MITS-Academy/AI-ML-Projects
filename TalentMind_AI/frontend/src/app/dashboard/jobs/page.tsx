"use client";

import React, { useEffect, useState } from 'react';
import { Plus, MapPin, Users, CheckCircle2, ChevronRight, Briefcase } from 'lucide-react';

export default function JobsPage() {
  const [jobs, setJobs] = useState<any[]>([]);

  useEffect(() => {
    fetch('http://localhost:8001/api/jobs')
      .then(res => res.json())
      .then(data => setJobs(data.jobs))
      .catch(console.error);
  }, []);

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex items-end justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Job Descriptions</h1>
          <p className="text-slate-400">Manage open roles and define AI matching criteria.</p>
        </div>
        <button className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(99,102,241,0.3)]">
          <Plus className="w-5 h-5" /> Create New Role
        </button>
      </div>

      <div className="space-y-6">
        {jobs.map(job => (
          <div key={job.id} className="glass-panel p-6 rounded-3xl border border-white/5 hover:border-indigo-500/30 transition-colors group cursor-pointer">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors">{job.title}</h2>
                  <span className="px-2.5 py-1 rounded-md bg-green-500/10 text-green-400 border border-green-500/20 text-xs font-semibold uppercase tracking-wider">
                    {job.status}
                  </span>
                </div>
                
                <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400 mb-4">
                  <div className="flex items-center gap-1.5"><Briefcase className="w-4 h-4" /> {job.department}</div>
                  <div className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {job.location}</div>
                  <div className="flex items-center gap-1.5"><Users className="w-4 h-4" /> {job.experience_min}-{job.experience_max} Years Exp.</div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <span className="text-xs text-slate-500 font-medium py-1 pr-2">Required Skills:</span>
                  {job.required_skills.map((s: string, i: number) => (
                    <span key={i} className="px-2.5 py-1 rounded-md bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-xs font-medium">
                      {s}
                    </span>
                  ))}
                  {job.preferred_skills.length > 0 && (
                    <>
                      <span className="text-xs text-slate-500 font-medium py-1 px-2 border-l border-white/10">Preferred:</span>
                      {job.preferred_skills.map((s: string, i: number) => (
                        <span key={i} className="px-2.5 py-1 rounded-md bg-white/5 text-slate-300 border border-white/10 text-xs font-medium">
                          {s}
                        </span>
                      ))}
                    </>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-6 md:pl-6 md:border-l border-white/5">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white mb-1">{job.applicants}</div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider">Applicants</div>
                </div>
                <div className="w-12 h-12 rounded-full bg-white/5 group-hover:bg-indigo-500/20 flex items-center justify-center transition-colors">
                  <ChevronRight className="w-6 h-6 text-slate-400 group-hover:text-indigo-400" />
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
