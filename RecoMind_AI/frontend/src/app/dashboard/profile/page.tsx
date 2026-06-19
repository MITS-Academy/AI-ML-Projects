"use client";

import React, { useEffect, useState } from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { User, Tag, Clock } from 'lucide-react';

export default function ProfileIntelligence() {
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    fetch('http://localhost:8001/api/users/profile')
      .then(res => res.json())
      .then(data => setProfile(data))
      .catch(console.error);
  }, []);

  if (!profile) return null;

  const interestData = Object.entries(profile.interests).map(([key, value]) => ({
    subject: key,
    A: value,
    fullMark: 100,
  }));

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white tracking-tight mb-2">User Intelligence</h1>
        <p className="text-slate-400">Deep behavioral analysis and preference modeling.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Profile Card */}
        <div className="lg:col-span-1 glass-panel p-8 rounded-3xl flex flex-col items-center text-center">
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-purple-600 to-blue-500 flex items-center justify-center mb-6 shadow-xl">
            <User className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-1">{profile.name}</h2>
          <p className="text-slate-400 mb-6">{profile.email}</p>
          
          <div className="w-full bg-white/5 border border-white/10 rounded-xl p-4 mb-6">
            <div className="text-xs text-slate-500 uppercase font-semibold mb-1">AI Segment Classification</div>
            <div className="text-purple-400 font-bold flex items-center justify-center gap-2">
              <Tag className="w-4 h-4" /> {profile.segment}
            </div>
          </div>

          <div className="w-full text-left">
            <h3 className="text-sm font-bold text-white mb-4">Recent Behavioral Footprint</h3>
            <div className="space-y-4">
              {profile.recent_activity.map((act: any, i: number) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="mt-1"><Clock className="w-4 h-4 text-slate-500" /></div>
                  <div>
                    <div className="text-sm text-white"><span className="text-purple-400">{act.action}</span> {act.item}</div>
                    <div className="text-xs text-slate-500">{act.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Radar Chart */}
        <div className="lg:col-span-2 glass-panel p-8 rounded-3xl flex flex-col">
          <h2 className="text-xl font-bold text-white mb-6">Interest Vector Mapping</h2>
          <div className="flex-1 min-h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={interestData}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: 'transparent' }} axisLine={false} />
                <Radar name="User Profile" dataKey="A" stroke="#a855f7" fill="#a855f7" fillOpacity={0.4} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}
