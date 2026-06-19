"use client";

import React from 'react';
import { useSentiment } from '@/context/SentimentContext';
import { SmilePlus, Zap, Frown } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';

export default function EmotionAnalyticsPage() {
  const { getOverallStats } = useSentiment();
  const stats = getOverallStats();

  if (!stats) {
    return (
      <div className="flex h-full items-center justify-center text-gray-500">
        No emotion data available. Upload data in the Sentiment Engine.
      </div>
    );
  }

  return (
    <div className="p-8 pb-20">
      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <SmilePlus className="w-8 h-8 text-brand-purple" />
          Emotion Intelligence
        </h1>
        <p className="text-gray-400 mt-1">Deep dive into the nuanced emotional spectrum of your customers.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-card p-6 rounded-xl border border-white/10 flex flex-col items-center">
          <h3 className="text-xl font-bold mb-4">Emotional Spectrum Radar</h3>
          <div className="w-full h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={stats.emotions}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="name" stroke="rgba(255,255,255,0.5)" />
                <PolarRadiusAxis angle={30} domain={[0, 'auto']} stroke="rgba(255,255,255,0.2)" />
                <Radar name="Emotion Score" dataKey="value" stroke="#c240ff" fill="#c240ff" fillOpacity={0.5} />
                <Tooltip contentStyle={{ backgroundColor: '#12121a', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-6 rounded-xl border border-white/10">
            <h3 className="text-lg font-bold flex items-center gap-2 mb-4">
              <Zap className="w-5 h-5 text-sentiment-positive" /> Top Dominant Emotions
            </h3>
            <div className="space-y-4">
              {stats.emotions.slice(0, 3).map((e: any, i: number) => (
                <div key={i}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{e.name}</span>
                    <span className="font-mono text-gray-400">{e.value} points</span>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-2">
                    <div className="bg-gradient-to-r from-brand-accent to-brand-purple h-2 rounded-full" style={{ width: `${Math.min(e.value * 2, 100)}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="glass-card p-6 rounded-xl border border-white/10">
            <h3 className="text-lg font-bold flex items-center gap-2 mb-4">
              <Frown className="w-5 h-5 text-sentiment-negative" /> Risk Areas
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Based on the extracted data, there is a prominent level of <strong>{stats.emotions.find((e:any) => e.name === 'Frustration' || e.name === 'Anger')?.name || 'Negative Emotion'}</strong> connected to topics like <strong>{stats.trendingTopics[0]?.name}</strong>. Monitor these areas closely to prevent churn.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
