"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Users, 
  FileUp, 
  Briefcase, 
  BarChart3, 
  BrainCircuit,
  FileText,
  Settings,
  Bell,
  Search
} from 'lucide-react';

const navItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Candidates', href: '/dashboard/candidates', icon: Users },
  { name: 'Resume Screening', href: '/dashboard/screening', icon: FileUp },
  { name: 'Job Descriptions', href: '/dashboard/jobs', icon: Briefcase },
  { name: 'Talent Analytics', href: '/dashboard/analytics', icon: BarChart3 },
  { name: 'AI Insights', href: '/dashboard/insights', icon: BrainCircuit },
  { name: 'Reports', href: '/dashboard/reports', icon: FileText },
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
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-teal-500 flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.3)]">
            <BrainCircuit className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-white tracking-tight">TalentMind <span className="text-indigo-400">AI</span></span>
        </div>
        
        {/* Navigation */}
        <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 px-3">Recruitment</div>
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
            return (
              <Link 
                key={item.name} 
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                  isActive 
                    ? 'bg-indigo-500/15 text-indigo-400 font-medium' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                }`}
              >
                <item.icon className={`w-5 h-5 ${isActive ? 'text-indigo-400' : 'text-slate-500'}`} />
                <span className="text-sm">{item.name}</span>
              </Link>
            )
          })}
        </nav>
        
        {/* User Profile */}
        <div className="p-4 border-t border-white/5">
          <div className="flex items-center gap-3 px-2 py-2 hover:bg-white/5 rounded-lg cursor-pointer transition-colors">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 border border-white/10"></div>
            <div>
              <p className="text-sm font-medium text-white">Lead Recruiter</p>
              <p className="text-xs text-slate-500">Enterprise Plan</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 relative">
        {/* Top Header */}
        <header className="h-16 border-b border-white/5 bg-[#0f0f12]/80 backdrop-blur-md flex items-center justify-between px-8 z-10">
          <div className="flex items-center gap-4 w-96">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input 
                type="text" 
                placeholder="Search candidates, skills, or jobs..." 
                className="w-full bg-[#18181b] border border-white/5 rounded-full pl-10 pr-4 py-1.5 text-sm focus:outline-none focus:border-indigo-500/50 transition-colors placeholder:text-slate-500 text-slate-300"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-500 rounded-full border-2 border-[#09090b]"></span>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-gradient-to-br from-[#09090b] to-[#0f0f12]">
          {children}
        </main>
      </div>
    </div>
  );
}
