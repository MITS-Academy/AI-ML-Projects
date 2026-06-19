"use client";

import React from 'react';
import { useSentiment } from '@/context/SentimentContext';
import { BarChart2, Download, CheckCircle2 } from 'lucide-react';

export default function ReportsPage() {
  const { getOverallStats } = useSentiment();
  const stats = getOverallStats();

  if (!stats) {
    return (
      <div className="flex h-full items-center justify-center text-gray-500">
        No data available for report generation.
      </div>
    );
  }

  return (
    <div className="p-8 pb-20">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <BarChart2 className="w-8 h-8 text-white" />
            Executive Reports
          </h1>
          <p className="text-gray-400 mt-1">AI-generated summaries of your brand's current performance.</p>
        </div>
        <button className="px-4 py-2 bg-white text-black rounded-lg font-semibold hover:bg-gray-200 transition-colors flex items-center gap-2">
          <Download className="w-4 h-4" /> Export PDF
        </button>
      </div>

      <div className="glass-card max-w-4xl mx-auto rounded-2xl p-10 border border-white/20 bg-white/5">
        <div className="text-center mb-10 pb-10 border-b border-white/10">
          <h2 className="text-2xl font-bold mb-2">SentiMind Executive Summary</h2>
          <p className="text-gray-400">Generated automatically based on {stats.totalAnalyzed} latest data points.</p>
        </div>

        <div className="space-y-8">
          <section>
            <h3 className="text-lg font-semibold mb-4 text-brand-accent">1. Overall Brand Health</h3>
            <p className="text-gray-300 leading-relaxed">
              The current sentiment landscape is predominantly <strong>{stats.percentages.positive}% positive</strong>. 
              Only {stats.percentages.negative}% of the processed interactions were flagged as negative, indicating a very stable and healthy brand perception in the market right now.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-4 text-brand-purple">2. Key Emotional Drivers</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              Our NLP models have detected that <strong>{stats.emotions[0]?.name}</strong> is the primary emotion driving customer interactions, followed closely by <strong>{stats.emotions[1]?.name}</strong>.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {stats.emotions.slice(0, 4).map((e: any, i: number) => (
                <div key={i} className="flex items-center gap-3 p-4 rounded-lg bg-black/20 border border-white/5">
                  <CheckCircle2 className="w-5 h-5 text-gray-500" />
                  <span className="font-medium text-white">{e.name}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-4 text-sentiment-positive">3. AI Recommendations</h3>
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-sentiment-positive/10 border border-sentiment-positive/20 text-sentiment-positive/90">
                <strong>Capitalize on Strengths:</strong> The topic of &quot;{stats.trendingTopics[0]?.name}&quot; is highly prevalent. Marketing teams should amplify user testimonials regarding this feature.
              </div>
              {stats.percentages.negative > 10 && (
                <div className="p-4 rounded-lg bg-sentiment-negative/10 border border-sentiment-negative/20 text-sentiment-negative/90">
                  <strong>Risk Mitigation:</strong> Negative sentiment is present. Investigate specific mentions containing frustration to prevent churn.
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
