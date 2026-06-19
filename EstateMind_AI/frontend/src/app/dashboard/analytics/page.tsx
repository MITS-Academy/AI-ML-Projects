"use client";

import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, LineChart, Line } from 'recharts';
import { LineChart as LineChartIcon, Activity, TrendingUp, DollarSign, Home } from 'lucide-react';

const mockPriceData = [
  { month: 'Jan', price: 72, demand: 85 },
  { month: 'Feb', price: 73, demand: 88 },
  { month: 'Mar', price: 71, demand: 82 },
  { month: 'Apr', price: 74, demand: 90 },
  { month: 'May', price: 76, demand: 95 },
  { month: 'Jun', price: 79, demand: 92 },
  { month: 'Jul', price: 82, demand: 98 },
];

const mockNeighborhoodData = [
  { name: 'Bandra West', yield: 4.2, growth: 12 },
  { name: 'Andheri East', yield: 5.5, growth: 8 },
  { name: 'Powai', yield: 4.8, growth: 15 },
  { name: 'Worli', yield: 3.2, growth: 18 },
  { name: 'Malad', yield: 5.0, growth: 7 },
];

export default function AnalyticsPage() {
  return (
    <div className="p-8 pb-24">
      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <LineChartIcon className="w-8 h-8 text-brand-primary" />
          Market Analytics
        </h1>
        <p className="text-gray-400 mt-2">Macro-level real estate trends and historical pricing data.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[
          { label: "Avg. City Price", value: "₹ 2.4 Cr", trend: "+12.4%", icon: DollarSign },
          { label: "Active Listings", value: "14,592", trend: "-2.1%", icon: Home },
          { label: "Avg. Rental Yield", value: "4.8%", trend: "+0.5%", icon: Activity },
          { label: "Market Demand", value: "Very High", trend: "+8.2%", icon: TrendingUp },
        ].map((stat, i) => (
          <div key={i} className="glass-card rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-white/5 rounded-lg border border-white/10">
                <stat.icon className="w-5 h-5 text-brand-highlight" />
              </div>
              <span className={`text-sm font-semibold ${stat.trend.startsWith('+') ? 'text-valuation-high' : 'text-valuation-low'}`}>
                {stat.trend}
              </span>
            </div>
            <h3 className="text-2xl font-bold mb-1">{stat.value}</h3>
            <p className="text-gray-400 text-sm">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Price Trend Chart */}
        <div className="lg:col-span-2 glass-card rounded-2xl p-6 border border-white/10">
          <h3 className="text-lg font-semibold mb-6">City-Wide Property Price Growth (in Lakhs)</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockPriceData}>
                <defs>
                  <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="month" stroke="rgba(255,255,255,0.5)" axisLine={false} tickLine={false} />
                <YAxis stroke="rgba(255,255,255,0.5)" axisLine={false} tickLine={false} domain={['dataMin - 5', 'auto']} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(20, 20, 30, 0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="price" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorPrice)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Demand Indicator */}
        <div className="lg:col-span-1 glass-card rounded-2xl p-6 border border-white/10 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-semibold mb-2">Market Demand Index</h3>
            <p className="text-sm text-gray-400 mb-6">Real-time buyer interest vs available inventory.</p>
          </div>
          
          <div className="relative flex-1 flex items-center justify-center">
            <div className="w-48 h-48 rounded-full border-[8px] border-white/5 flex items-center justify-center relative shadow-[0_0_50px_rgba(16,185,129,0.2)]">
              {/* Fake Gauge */}
              <svg className="absolute inset-0 w-full h-full -rotate-90">
                <circle cx="96" cy="96" r="88" fill="none" stroke="#10b981" strokeWidth="8" strokeDasharray="552" strokeDashoffset="55" strokeLinecap="round" />
              </svg>
              <div className="text-center">
                <span className="text-4xl font-bold text-white">92</span>
                <span className="text-valuation-high font-bold ml-1">/100</span>
                <p className="text-sm text-gray-400 mt-1">Extreme Demand</p>
              </div>
            </div>
          </div>
        </div>

        {/* Neighborhood Comparison */}
        <div className="lg:col-span-3 glass-card rounded-2xl p-6 border border-white/10 mt-2">
          <h3 className="text-lg font-semibold mb-6">Top Neighborhoods by Capital Growth (%)</h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockNeighborhoodData} layout="vertical" margin={{ top: 0, right: 30, left: 40, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={true} vertical={false} />
                <XAxis type="number" stroke="rgba(255,255,255,0.5)" />
                <YAxis dataKey="name" type="category" stroke="rgba(255,255,255,0.7)" axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{fill: 'rgba(255,255,255,0.05)'}}
                  contentStyle={{ backgroundColor: 'rgba(20, 20, 30, 0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                />
                <Bar dataKey="growth" fill="#818cf8" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
