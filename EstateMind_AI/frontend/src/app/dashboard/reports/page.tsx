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
      title: "Q3 Real Estate Market Analysis",
      description: "Comprehensive 24-page PDF covering tier-1 city trends, price fluctuations, and macro-economic factors affecting real estate.",
      icon: FileBarChart,
      color: "text-brand-primary"
    },
    {
      id: "portfolio-audit",
      title: "AI Portfolio Audit & Strategy",
      description: "Personalized insights based on your saved properties, highlighting risks and yield optimization strategies for the next 12 months.",
      icon: FileText,
      color: "text-brand-highlight"
    }
  ];

  return (
    <div className="p-8 pb-24">
      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <FileText className="w-8 h-8 text-brand-primary" />
          Report Generation Center
        </h1>
        <p className="text-gray-400 mt-2">Export AI-driven analytics into professional, enterprise-grade PDF reports.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl">
        {reports.map((report) => {
          const isGenerating = generating === report.id;
          const isCompleted = completed.includes(report.id);

          return (
            <motion.div 
              key={report.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card rounded-2xl p-6 border border-white/10 flex flex-col"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className={`p-3 rounded-xl bg-white/5 border border-white/5 ${report.color}`}>
                  <report.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{report.title}</h3>
                  <p className="text-sm text-gray-400 mt-1 leading-relaxed">{report.description}</p>
                </div>
              </div>

              <div className="mt-auto pt-4 border-t border-white/5">
                {isCompleted ? (
                  <button className="w-full py-3 rounded-lg bg-valuation-high/20 text-valuation-high border border-valuation-high/50 font-semibold flex items-center justify-center gap-2 transition-all hover:bg-valuation-high/30">
                    <Download className="w-4 h-4" /> Download PDF Report
                  </button>
                ) : (
                  <button 
                    onClick={() => handleGenerate(report.id)}
                    disabled={isGenerating}
                    className="w-full py-3 rounded-lg bg-white/5 text-white border border-white/10 font-semibold flex items-center justify-center gap-2 transition-all hover:bg-white/10 hover:border-brand-primary/50 disabled:opacity-50"
                  >
                    {isGenerating ? (
                      <><Loader2 className="w-4 h-4 animate-spin" /> Compiling AI Data...</>
                    ) : (
                      <><CheckCircle2 className="w-4 h-4" /> Generate Report</>
                    )}
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
      
      {/* Enterprise CTA */}
      <div className="mt-12 glass-card rounded-2xl p-8 border border-brand-accent/30 bg-gradient-to-br from-brand-primary/10 to-transparent max-w-5xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-xl font-bold mb-2">Need Custom API Reports?</h3>
          <p className="text-gray-400 text-sm">Connect EstateMind AI directly to your Salesforce or Tableau dashboard via our Enterprise API.</p>
        </div>
        <button className="px-6 py-3 rounded-lg bg-brand-primary hover:bg-brand-accent transition-colors font-semibold text-sm whitespace-nowrap flex items-center gap-2">
          View Documentation <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
