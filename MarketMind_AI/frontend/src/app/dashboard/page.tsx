"use client";

import React from 'react';
import { Activity, TrendingUp, TrendingDown, DollarSign, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockData = [
  { name: 'Mon', value: 4000 },
  { name: 'Tue', value: 3000 },
  { name: 'Wed', value: 5000 },
  { name: 'Thu', value: 4780 },
  { name: 'Fri', value: 5890 },
  { name: 'Sat', value: 6390 },
  { name: 'Sun', value: 7490 },
];

export default function DashboardOverview() {
  return (
    <div className="p-8 pb-24">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-1">Market Overview</h1>
        <p className="text-sm text-finance-muted">Welcome back. AI is currently scanning 12,402 equities for trading opportunities.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-finance-muted text-sm font-medium">S&P 500 (Predicted)</h3>
            <Activity className="w-5 h-5 text-finance-accent" />
          </div>
          <div className="text-3xl font-bold mb-1">5,142.30</div>
          <div className="flex items-center gap-1 text-finance-up text-sm font-medium">
            <ArrowUpRight className="w-4 h-4" /> +1.24% (Next 7 days)
          </div>
        </div>
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-finance-muted text-sm font-medium">NASDAQ 100</h3>
            <TrendingUp className="w-5 h-5 text-finance-highlight" />
          </div>
          <div className="text-3xl font-bold mb-1">18,230.15</div>
          <div className="flex items-center gap-1 text-finance-up text-sm font-medium">
            <ArrowUpRight className="w-4 h-4" /> +0.8%
          </div>
        </div>
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-finance-muted text-sm font-medium">Portfolio Value</h3>
            <DollarSign className="w-5 h-5 text-finance-muted" />
          </div>
          <div className="text-3xl font-bold mb-1">$124,500.00</div>
          <div className="flex items-center gap-1 text-finance-down text-sm font-medium">
            <ArrowDownRight className="w-4 h-4" /> -0.2%
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass-card rounded-2xl p-6 border border-white/5">
          <h3 className="font-semibold mb-6">Portfolio Performance vs Market</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="#8A94A6" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#8A94A6" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0B111A', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Line type="monotone" dataKey="value" stroke="#00BFFF" strokeWidth={3} dot={false} activeDot={{ r: 6, fill: '#00BFFF' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6 border border-white/5">
          <h3 className="font-semibold mb-4">Top AI Signals</h3>
          <div className="space-y-4">
            {[
              { ticker: 'NVDA', signal: 'STRONG BUY', conf: '94%', price: '$942.10', change: '+5.1%' },
              { ticker: 'TSLA', signal: 'SELL', conf: '82%', price: '$175.22', change: '-2.4%' },
              { ticker: 'AMD', signal: 'BUY', conf: '88%', price: '$164.50', change: '+1.8%' },
              { ticker: 'PLTR', signal: 'HOLD', conf: '75%', price: '$22.14', change: '+0.5%' },
            ].map((stock) => (
              <div key={stock.ticker} className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer border border-white/5">
                <div>
                  <div className="font-bold text-sm">{stock.ticker}</div>
                  <div className={`text-xs mt-0.5 font-medium ${stock.signal.includes('BUY') ? 'text-finance-up' : stock.signal.includes('SELL') ? 'text-finance-down' : 'text-finance-highlight'}`}>
                    {stock.signal} ({stock.conf})
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-medium text-sm">{stock.price}</div>
                  <div className={`text-xs mt-0.5 ${stock.change.startsWith('+') ? 'text-finance-up' : 'text-finance-down'}`}>
                    {stock.change}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
