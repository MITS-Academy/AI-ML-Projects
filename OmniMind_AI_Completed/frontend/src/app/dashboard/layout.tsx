"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  MessageSquare, 
  Database, 
  Bot, 
  BarChart2, 
  Workflow,
  Settings,
  BrainCircuit,
  Search,
  Plus
} from 'lucide-react';

const navItems = [
  { name: 'AI Chat', href: '/dashboard', icon: MessageSquare },
  { name: 'Knowledge Base', href: '/dashboard/knowledge', icon: Database },
  { name: 'AI Agents', href: '/dashboard/agents', icon: Bot },
  { name: 'Workflows', href: '/dashboard/workflows', icon: Workflow },
  { name: 'Analytics', href: '/dashboard/analytics', icon: BarChart2 },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex h-screen bg-[#09090b] text-slate-200 overflow-hidden font-sans">
      
      {/* Sidebar */}
      <aside className="w-[280px] bg-[#0f0f12] border-r border-white/5 flex flex-col relative z-20">
        
        {/* Logo */}
        <div className="p-5 flex items-center gap-3 border-b border-white/5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center">
            <BrainCircuit className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-white tracking-tight">OmniMind</span>
        </div>
        
        {/* New Chat Button */}
        <div className="p-4">
          <button className="w-full py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-medium flex items-center gap-2 transition-all">
            <Plus className="w-4 h-4" /> New Workspace
          </button>
        </div>
        
        {/* Search */}
        <div className="px-4 mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search conversations..." 
              className="w-full bg-[#18181b] border border-white/5 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-purple-500/50 transition-colors"
            />
          </div>
        </div>
        
        {/* Navigation */}
        <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 px-3">Main Menu</div>
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link 
                key={item.name} 
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
                  isActive 
                    ? 'bg-purple-500/10 text-purple-400 font-medium' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                }`}
              >
                <item.icon className={`w-4 h-4 ${isActive ? 'text-purple-400' : 'text-slate-500'}`} />
                <span className="text-sm">{item.name}</span>
              </Link>
            )
          })}
          
          <div className="mt-8 mb-3 px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Recent Chats</div>
          <div className="space-y-1">
            <a href="#" className="block px-3 py-1.5 text-sm text-slate-400 hover:text-slate-200 hover:bg-white/5 rounded-lg truncate">Analysis of Q3 Financials</a>
            <a href="#" className="block px-3 py-1.5 text-sm text-slate-400 hover:text-slate-200 hover:bg-white/5 rounded-lg truncate">React Three Fiber Setup</a>
            <a href="#" className="block px-3 py-1.5 text-sm text-slate-400 hover:text-slate-200 hover:bg-white/5 rounded-lg truncate">Marketing Email Draft</a>
          </div>
        </nav>
        
        {/* User Profile */}
        <div className="p-4 border-t border-white/5">
          <div className="flex items-center gap-3 px-2 py-2 hover:bg-white/5 rounded-lg cursor-pointer transition-colors">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-green-500"></div>
            <div>
              <p className="text-sm font-medium text-white">Enterprise User</p>
              <p className="text-xs text-slate-500">Pro Plan</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden bg-[#09090b]">
        {children}
      </main>
    </div>
  );
}
