"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  TrendingUp, BarChart2, Activity, Briefcase, 
  Settings, MessageSquare, FileText, Bell, Search 
} from 'lucide-react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: BarChart2 },
    { name: 'Forecasting', href: '/dashboard/forecasting', icon: TrendingUp },
    { name: 'Stock Analysis', href: '/dashboard/stocks', icon: Activity },
    { name: 'Portfolio', href: '/dashboard/portfolio', icon: Briefcase },
    { name: 'AI Insights', href: '/dashboard/ai', icon: MessageSquare },
    { name: 'Reports', href: '/dashboard/reports', icon: FileText },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-finance-dark text-white flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 bg-finance-panel/50 hidden md:flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-white/5">
          <Link href="/" className="flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-finance-highlight" />
            <span className="font-bold tracking-tight">MarketMind <span className="text-finance-highlight">AI</span></span>
          </Link>
        </div>
        
        <div className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.name} href={item.href}>
                <div className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${isActive ? 'bg-finance-highlight/10 text-finance-highlight' : 'text-finance-muted hover:bg-white/5 hover:text-white'}`}>
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium text-sm">{item.name}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 flex items-center justify-between px-8 border-b border-white/5 bg-finance-panel/30 backdrop-blur-md sticky top-0 z-10">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-finance-muted" />
              <input 
                type="text" 
                placeholder="Search AAPL, TSLA, BTC..." 
                className="w-full bg-black/40 border border-white/10 rounded-full pl-9 pr-4 py-1.5 text-sm outline-none focus:border-finance-highlight transition-colors text-white"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-finance-muted hover:text-white transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-finance-up rounded-full border border-finance-dark"></span>
            </button>
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-finance-accent to-finance-highlight flex items-center justify-center font-bold text-xs">
              AI
            </div>
          </div>
        </header>
        
        {/* Page Content */}
        <div className="flex-1 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
