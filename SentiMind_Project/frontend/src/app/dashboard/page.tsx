"use client";

import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Activity, Users, MessageCircle, AlertTriangle, ArrowUpRight, ArrowDownRight, TrendingUp, SmilePlus } from 'lucide-react';
import { useSentiment } from '@/context/SentimentContext';

const sentimentTrendData = [
  { name: 'Mon', positive: 65, neutral: 20, negative: 15 },
  { name: 'Tue', positive: 70, neutral: 18, negative: 12 },
  { name: 'Wed', positive: 68, neutral: 22, negative: 10 },
  { name: 'Thu', positive: 85, neutral: 10, negative: 5 },
  { name: 'Fri', positive: 80, neutral: 15, negative: 5 },
  { name: 'Sat', positive: 88, neutral: 10, negative: 2 },
  { name: 'Sun', positive: 92, neutral: 5, negative: 3 },
];

export default function DashboardOverview() {
  const { getOverallStats } = useSentiment();
  const stats = getOverallStats();
  
  const emotionData = stats ? stats.emotions.slice(0, 5) : [];
  const healthScore = stats ? stats.percentages.positive : 0;
  const totalAnalyzed = stats ? stats.totalAnalyzed : 0;
  return (
    <div className="p-8 pb-20">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Brand Intelligence Hub</h1>
          <p className="text-gray-400 mt-1">Real-time overview of customer sentiment and market perception.</p>
        </div>
        <button className="px-4 py-2 bg-brand-accent/20 text-brand-accent border border-brand-accent/50 rounded-lg font-medium hover:bg-brand-accent/30 transition-colors flex items-center gap-2">
          <Activity className="w-4 h-4" /> Live Sync Active
        </button>
      </div>

      {/* Top Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[
          { label: "Overall Brand Health", value: `${healthScore}/100`, trend: "+4.2%", positive: true, icon: Activity },
          { label: "Analyzed Mentions", value: `${totalAnalyzed}`, trend: "+12.5%", positive: true, icon: MessageCircle },
          { label: "Customer Satisfaction", value: `${healthScore}%`, trend: "-1.1%", positive: false, icon: Users },
          { label: "Active Critical Alerts", value: "2", trend: "-5", positive: true, icon: AlertTriangle, alert: true },
        ].map((stat, i) => (
          <div key={i} className={`glass-card p-6 rounded-xl ${stat.alert ? 'border-red-500/30 bg-red-500/5' : ''}`}>
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2 rounded-lg ${stat.alert ? 'bg-red-500/20 text-red-400' : 'bg-brand-accent/20 text-brand-accent'}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div className={`flex items-center gap-1 text-sm font-medium ${stat.positive ? 'text-sentiment-positive' : 'text-sentiment-negative'}`}>
                {stat.trend}
                {stat.positive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
            <h3 className="text-3xl font-bold">{stat.value}</h3>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        
        {/* Main Sentiment Trend */}
        <div className="lg:col-span-2 glass-card p-6 rounded-xl border border-white/10">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-brand-purple" /> 7-Day Sentiment Trend
            </h3>
            <select className="bg-white/5 border border-white/10 rounded-lg px-3 py-1 text-sm outline-none">
              <option>All Sources</option>
              <option>Twitter / X</option>
              <option>App Store Reviews</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={sentimentTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorPos" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorNeg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.2)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="rgba(255,255,255,0.2)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#12121a', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="positive" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorPos)" />
                <Area type="monotone" dataKey="negative" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#colorNeg)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Emotion Distribution */}
        <div className="glass-card p-6 rounded-xl border border-white/10">
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <SmilePlus className="w-5 h-5 text-brand-accent" /> Emotion Distribution
          </h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={emotionData} layout="vertical" margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={true} vertical={false} />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" stroke="rgba(255,255,255,0.5)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{fill: 'rgba(255,255,255,0.05)'}}
                  contentStyle={{ backgroundColor: '#12121a', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                />
                <Bar dataKey="value" fill="#40c4ff" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
