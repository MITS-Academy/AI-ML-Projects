import React from 'react';
import Link from 'next/link';
import { Brain, LayoutDashboard, BarChart2, MessageSquare, TrendingUp, Settings, HelpCircle, Activity, SmilePlus } from 'lucide-react';
import { SentimentProvider } from '@/context/SentimentContext';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SentimentProvider>
      <div className="flex h-screen bg-brand-dark text-white font-sans overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r border-white/10 bg-brand-panel flex flex-col justify-between">
        <div>
          <div className="p-6 flex items-center gap-2 border-b border-white/5">
            <Brain className="text-brand-accent w-6 h-6" />
            <span className="text-lg font-bold tracking-wider text-glow">SentiMind AI</span>
          </div>
          
          <div className="p-4 space-y-2 mt-4">
            <p className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Main</p>
            
            <Link href="/dashboard" className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-white/5 text-white font-medium hover:bg-white/10 transition-colors">
              <LayoutDashboard className="w-5 h-5 text-brand-accent" />
              <span>Dashboard</span>
            </Link>
            
            <Link href="/dashboard/sentiment" className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-gray-400 font-medium hover:bg-white/5 hover:text-white transition-colors">
              <MessageSquare className="w-5 h-5" />
              <span>Sentiment Engine</span>
            </Link>

            <Link href="/dashboard/emotions" className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-gray-400 font-medium hover:bg-white/5 hover:text-white transition-colors">
              <SmilePlus className="w-5 h-5" />
              <span>Emotion Analytics</span>
            </Link>
            
            <p className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mt-8 mb-2">Intelligence</p>

            <Link href="/dashboard/trends" className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-gray-400 font-medium hover:bg-white/5 hover:text-white transition-colors">
              <TrendingUp className="w-5 h-5 text-brand-purple" />
              <span>Live Trends</span>
            </Link>
            
            <Link href="/dashboard/ai-analyst" className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-gray-400 font-medium hover:bg-white/5 hover:text-white transition-colors relative">
              <Brain className="w-5 h-5 text-sentiment-positive" />
              <span>AI Analyst</span>
              <span className="absolute right-2 top-2 w-2 h-2 rounded-full bg-sentiment-positive animate-pulse" />
            </Link>
            
            <Link href="/dashboard/reports" className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-gray-400 font-medium hover:bg-white/5 hover:text-white transition-colors">
              <BarChart2 className="w-5 h-5" />
              <span>Custom Reports</span>
            </Link>
          </div>
        </div>

        <div className="p-4 border-t border-white/5 space-y-2">
          <Link href="/dashboard/settings" className="flex items-center gap-3 px-4 py-2 text-gray-400 hover:text-white transition-colors">
            <Settings className="w-5 h-5" />
            <span className="text-sm">Settings</span>
          </Link>
          <div className="flex items-center gap-3 px-4 py-2 text-gray-400 hover:text-white transition-colors cursor-pointer">
            <HelpCircle className="w-5 h-5" />
            <span className="text-sm">Help & Support</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-y-auto relative bg-brand-dark">
        {children}
      </main>
    </div>
    </SentimentProvider>
  );
}
