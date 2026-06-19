"use client";

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Mail, Phone, Briefcase, GraduationCap, Building, ThumbsUp, ThumbsDown, BrainCircuit } from 'lucide-react';
import Link from 'next/link';

export default function CandidateProfile() {
  const params = useParams();
  const router = useRouter();
  const [candidate, setCandidate] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:8001/api/candidates/${params.id}`)
      .then(res => res.json())
      .then(data => {
        if (data.candidate) {
          setCandidate(data.candidate);
        }
        setLoading(false);
      })
      .catch(console.error);
  }, [params.id]);

  if (loading) return <div className="p-8 text-slate-400">Loading candidate profile...</div>;
  if (!candidate) return <div className="p-8 text-slate-400">Candidate not found.</div>;

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <button onClick={() => router.back()} className="flex items-center gap-2 text-sm text-slate-400 hover:text-white mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Candidates
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Basic Info */}
        <div className="space-y-6">
          <div className="glass-panel p-8 rounded-3xl border border-white/5 relative overflow-hidden text-center">
            <div className={`absolute top-0 left-0 w-full h-1 ${
              candidate.tier === 'Excellent' ? 'bg-green-500' : 
              candidate.tier === 'Strong' ? 'bg-indigo-500' : 
              candidate.tier === 'Moderate' ? 'bg-amber-500' : 'bg-red-500'
            }`} />
            
            <div className="w-24 h-24 rounded-full bg-slate-800 flex items-center justify-center text-3xl font-bold text-slate-300 mx-auto mb-4 border-4 border-[#09090b] shadow-xl">
              {candidate.name.split(' ').map((n: string) => n[0]).join('')}
            </div>
            
            <h1 className="text-2xl font-bold text-white mb-1">{candidate.name}</h1>
            <p className="text-indigo-400 font-medium mb-4">{candidate.title}</p>
            
            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6 ${
                  candidate.tier === 'Excellent' ? 'tier-excellent' : 
                  candidate.tier === 'Strong' ? 'tier-strong' : 
                  candidate.tier === 'Moderate' ? 'tier-moderate' : 'tier-weak'
                }`}>
              {candidate.match_score}% Match • {candidate.tier}
            </div>

            <div className="space-y-3 text-sm text-slate-400 text-left bg-black/20 p-4 rounded-xl border border-white/5">
              <div className="flex items-center gap-3"><Mail className="w-4 h-4 text-slate-500" /> {candidate.email}</div>
              <div className="flex items-center gap-3"><Phone className="w-4 h-4 text-slate-500" /> {candidate.phone}</div>
              <div className="flex items-center gap-3"><Building className="w-4 h-4 text-slate-500" /> {candidate.company}</div>
              <div className="flex items-center gap-3"><Briefcase className="w-4 h-4 text-slate-500" /> {candidate.experience_years} years exp.</div>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-3xl border border-white/5">
            <h3 className="text-lg font-semibold text-white mb-4">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {candidate.skills.map((s: string, idx: number) => (
                <span key={idx} className="px-3 py-1.5 rounded-lg bg-white/5 text-sm text-slate-300 border border-white/10 hover:bg-white/10 transition-colors">
                  {s}
                </span>
              ))}
            </div>
          </div>
          
          <div className="glass-panel p-6 rounded-3xl border border-white/5">
            <h3 className="text-lg font-semibold text-white mb-4">Education</h3>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5 text-slate-400" />
              </div>
              <div>
                <div className="font-medium text-white">{candidate.education.degree}</div>
                <div className="text-sm text-slate-400">{candidate.education.university}</div>
                <div className="text-xs text-slate-500 mt-1">Class of {candidate.education.year}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: AI Analysis & Scoring */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* AI Assessment */}
          <div className="glass-panel p-8 rounded-3xl border border-indigo-500/20 bg-gradient-to-br from-indigo-500/5 to-transparent relative overflow-hidden">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30">
                <BrainCircuit className="w-5 h-5 text-indigo-400" />
              </div>
              <h2 className="text-xl font-bold text-white">AI Intelligence Report</h2>
            </div>
            
            <p className="text-slate-300 leading-relaxed mb-8 bg-black/20 p-5 rounded-2xl border border-white/5 italic">
              "{candidate.ai_summary}"
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-green-500/5 p-5 rounded-2xl border border-green-500/10">
                <h4 className="flex items-center gap-2 font-semibold text-green-400 mb-3"><ThumbsUp className="w-4 h-4" /> Top Strengths</h4>
                <ul className="space-y-2">
                  {candidate.strengths.map((s: string, i: number) => (
                    <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                      <span className="text-green-500 mt-0.5">•</span> {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-red-500/5 p-5 rounded-2xl border border-red-500/10">
                <h4 className="flex items-center gap-2 font-semibold text-red-400 mb-3"><ThumbsDown className="w-4 h-4" /> Potential Risks</h4>
                <ul className="space-y-2">
                  {candidate.weaknesses.map((s: string, i: number) => (
                    <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                      <span className="text-red-500 mt-0.5">•</span> {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between">
              <span className="text-sm text-slate-400">AI Recommendation:</span>
              <span className={`font-semibold ${
                candidate.recommendation === 'Strongly Recommended' ? 'text-green-400' :
                candidate.recommendation === 'Recommended' ? 'text-indigo-400' :
                candidate.recommendation === 'Consider' ? 'text-amber-400' : 'text-red-400'
              }`}>{candidate.recommendation}</span>
            </div>
          </div>

          {/* Match Scoring Breakdown */}
          <div className="glass-panel p-8 rounded-3xl border border-white/5">
            <h2 className="text-xl font-bold text-white mb-6">Match Score Breakdown</h2>
            <div className="space-y-6">
              {[
                { label: "Overall Skills Match", val: candidate.skills_match, color: "bg-indigo-500" },
                { label: "Experience Relevance", val: candidate.experience_match, color: "bg-teal-500" },
                { label: "Education Match", val: candidate.education_match, color: "bg-blue-500" },
                { label: "Project Alignment", val: candidate.projects_match, color: "bg-purple-500" },
              ].map((m, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-300">{m.label}</span>
                    <span className="font-semibold text-white">{m.val}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-black/40 rounded-full overflow-hidden border border-white/5">
                    <div 
                      className={`h-full rounded-full ${m.color} relative overflow-hidden`}
                      style={{ '--score': `${m.val}%` } as React.CSSProperties}
                    >
                      <div className="absolute inset-0 bg-white/20 w-full h-full animate-[shimmer_2s_infinite] -translate-x-full" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-8 pt-8 border-t border-white/5 flex gap-4">
              <button className="flex-1 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition-colors shadow-[0_0_15px_rgba(99,102,241,0.3)]">
                Schedule Interview
              </button>
              <button className="px-6 py-3 rounded-xl glass-panel hover:bg-white/10 text-white font-medium transition-colors border border-white/10">
                Reject Candidate
              </button>
            </div>
          </div>

        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes shimmer { 100% { transform: translateX(100%); } }
        .bg-indigo-500 { animation: score-fill 1s ease-out forwards; }
        .bg-teal-500 { animation: score-fill 1.2s ease-out forwards; }
        .bg-blue-500 { animation: score-fill 1.4s ease-out forwards; }
        .bg-purple-500 { animation: score-fill 1.6s ease-out forwards; }
      `}} />
    </div>
  );
}
