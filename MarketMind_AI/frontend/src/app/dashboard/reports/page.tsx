"use client";

import React, { useState } from 'react';
import { FileText, Download, CheckCircle2, FileBarChart, Loader2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ReportsPage() {
  const [generating, setGenerating] = useState<string | null>(null);
  const [completed, setCompleted] = useState<string[]>([]);

  const handleGenerate = (reportId: string) => {
    setGenerating(reportId);
    setTimeout(() => {
      setGenerating(null);
      setCompleted(prev => [...prev, reportId]);
    }, 2500);
  };

  const reports = [
    {
      id: "q3-market",
      title: "Quarterly Market Outlook",
      description: "Comprehensive 24-page PDF covering sector performance, predictive stock trends, and macro-economic factors.",
      icon: FileBarChart,
      color: "text-finance-highlight"
    },
    {
      id: "portfolio-audit",
      title: "AI Portfolio Risk Analysis",
      description: "Personalized insights based on your active portfolio, highlighting volatility risks and sector diversification.",
      icon: FileText,
      color: "text-finance-accent"
    }
  ];

  return (
    <div className="p-8 pb-24 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <FileText className="w-8 h-8 text-finance-highlight" />
          Report Generation Center
        </h1>
        <p className="text-gray-400 mt-2">Export AI-driven analytics into professional, enterprise-grade PDF or Excel reports.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reports.map((report) => {
          const isGenerating = generating === report.id;
          const isCompleted = completed.includes(report.id);

          return (
            <motion.div 
              key={report.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card rounded-2xl p-6 border border-white/5 flex flex-col hover:border-finance-highlight/30 transition-all"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className={`p-3 rounded-xl bg-black/50 border border-white/5 ${report.color}`}>
                  <report.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">{report.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{report.description}</p>
                </div>
              </div>

              <div className="mt-auto pt-4 border-t border-white/5">
                {isCompleted ? (
                  <button className="w-full py-3 rounded-xl bg-finance-up/10 text-finance-up border border-finance-up/30 font-bold flex items-center justify-center gap-2 transition-all hover:bg-finance-up/20">
                    <Download className="w-4 h-4" /> Download PDF Report
                  </button>
                ) : (
                  <button 
                    onClick={() => handleGenerate(report.id)}
                    disabled={isGenerating}
                    className="w-full py-3 rounded-xl bg-finance-highlight text-finance-dark font-bold flex items-center justify-center gap-2 transition-all hover:bg-white disabled:opacity-50"
                  >
                    {isGenerating ? (
                      <><Loader2 className="w-5 h-5 animate-spin" /> Compiling Financial Data...</>
                    ) : (
                      <><CheckCircle2 className="w-5 h-5" /> Generate Report</>
                    )}
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
      
      {/* Enterprise API CTA */}
      <div className="mt-12 glass-card rounded-2xl p-8 border border-finance-highlight/20 bg-finance-highlight/5 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-finance-highlight/10 blur-3xl rounded-full -mr-32 -mt-32" />
        <div className="relative z-10">
          <h3 className="text-xl font-bold mb-2">Enterprise API Access</h3>
          <p className="text-gray-400 text-sm max-w-lg leading-relaxed">Connect MarketMind AI directly to your Bloomberg Terminal, Tableau dashboard, or custom trading algorithms.</p>
        </div>
        <button className="relative z-10 px-6 py-3 rounded-xl border border-finance-highlight/50 text-finance-highlight hover:bg-finance-highlight/10 transition-colors font-bold text-sm whitespace-nowrap flex items-center gap-2">
          View Documentation <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
