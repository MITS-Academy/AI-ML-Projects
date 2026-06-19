"use client";

import React, { useState } from 'react';
import { FileText, Download, CheckCircle2, Loader2, Calendar } from 'lucide-react';

export default function ReportsPage() {
  const [generating, setGenerating] = useState<string | null>(null);
  const [completed, setCompleted] = useState<string[]>([]);

  const generateReport = (id: string) => {
    setGenerating(id);
    setTimeout(() => {
      setGenerating(null);
      setCompleted(prev => [...prev, id]);
    }, 2000);
  };

  const reports = [
    { id: "1", title: "Candidate Evaluation Report", desc: "Detailed breakdown of top 10 candidates for Senior Full Stack Developer role." },
    { id: "2", title: "Quarterly Hiring Analytics", desc: "Time-to-hire, screening accuracy, and candidate source distribution." },
    { id: "3", title: "Enterprise Skill Gap Analysis", desc: "Analysis of missing skills across the current talent pool vs market demand." },
    { id: "4", title: "Diversity & Inclusion Report", desc: "Demographic breakdown of the candidate pipeline." },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Report Generation Center</h1>
        <p className="text-slate-400">Generate and export AI-driven recruitment reports.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reports.map(report => (
          <div key={report.id} className="glass-panel p-6 rounded-3xl border border-white/5 flex flex-col">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center shrink-0">
                <FileText className="w-6 h-6 text-indigo-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">{report.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{report.desc}</p>
              </div>
            </div>
            
            <div className="mt-auto flex items-center justify-between pt-6 border-t border-white/5">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Calendar className="w-4 h-4" /> Last run: 2 days ago
              </div>
              
              {completed.includes(report.id) ? (
                <button className="px-4 py-2 rounded-lg bg-green-500/10 text-green-400 text-sm font-medium flex items-center gap-2 border border-green-500/20">
                  <Download className="w-4 h-4" /> Download PDF
                </button>
              ) : generating === report.id ? (
                <button disabled className="px-4 py-2 rounded-lg bg-indigo-500/10 text-indigo-400 text-sm font-medium flex items-center gap-2 border border-indigo-500/20 cursor-wait">
                  <Loader2 className="w-4 h-4 animate-spin" /> Generating...
                </button>
              ) : (
                <button onClick={() => generateReport(report.id)} className="px-4 py-2 rounded-lg glass-panel hover:bg-white/10 text-white text-sm font-medium flex items-center gap-2 transition-colors border border-white/10">
                  Generate Report
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
