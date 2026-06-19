"use client";

import React from 'react';
import { useSentiment } from '@/context/SentimentContext';
import { TrendingUp, Activity, ExternalLink } from 'lucide-react';

export default function TrendsPage() {
  const { data, getOverallStats } = useSentiment();
  const stats = getOverallStats();

  if (!stats) {
    return (
      <div className="flex h-full items-center justify-center text-gray-500">
        No trend data available. Upload data in the Sentiment Engine.
      </div>
    );
  }

  return (
    <div className="p-8 pb-20">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-brand-accent" />
            Live Market Trends
          </h1>
          <p className="text-gray-400 mt-1">Real-time feed of trending topics extracted from sentiment data.</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-sentiment-positive font-mono bg-sentiment-positive/10 px-3 py-1 rounded-full border border-sentiment-positive/30">
          <span className="w-2 h-2 rounded-full bg-sentiment-positive animate-pulse" />
          Live Stream Active
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-xl font-bold mb-4">Latest Extracted Feed</h3>
          {data.map((item) => (
            <div key={item.id} className="glass-card p-6 rounded-xl border border-white/5 hover:border-white/20 transition-all">
              <div className="flex justify-between items-start mb-3">
                <div className={`px-2 py-1 rounded-md text-xs font-bold ${
                  item.sentiment === 'Positive' ? 'bg-sentiment-positive/20 text-sentiment-positive' : 
                  item.sentiment === 'Negative' ? 'bg-sentiment-negative/20 text-sentiment-negative' : 
                  'bg-brand-accent/20 text-brand-accent'
                }`}>
                  {item.sentiment} ({item.score}%)
                </div>
                <span className="text-xs text-gray-500">{new Date(item.timestamp).toLocaleTimeString()}</span>
              </div>
              <p className="text-gray-300 mb-4">&quot;{item.text}&quot;</p>
              <div className="flex flex-wrap gap-2">
                {item.topics.map(t => (
                  <span key={t} className="text-xs px-2 py-1 bg-white/5 border border-white/10 rounded-full text-gray-400">
                    #{t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-brand-purple" /> Top Keywords
          </h3>
          <div className="glass-card rounded-xl border border-white/10 overflow-hidden">
            {stats.trendingTopics.map((topic: any, i: number) => (
              <div key={i} className="flex justify-between items-center p-4 border-b border-white/5 hover:bg-white/5 transition-colors">
                <span className="font-medium">{topic.name}</span>
                <span className="text-brand-accent font-mono bg-brand-accent/10 px-2 py-0.5 rounded text-sm">
                  {topic.count} mentions
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
