"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Image as ImageIcon, Activity, BrainCircuit, BarChart, Settings, ScanEye } from 'lucide-react';
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navItems = [
    { href: '/dashboard', label: 'Platform Overview', icon: LayoutDashboard },
    { href: '/dashboard/classify', label: 'Image Classification', icon: ImageIcon },
    { href: '/dashboard/xai', label: 'Explainable AI', icon: BrainCircuit },
    { href: '/dashboard/training', label: 'Model Training', icon: Activity },
    { href: '/dashboard/analytics', label: 'Analytics Center', icon: BarChart },
    { href: '/dashboard/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      {/* Sidebar */}
      <aside className="w-72 flex-shrink-0 vision-panel border-r border-white/5 flex flex-col h-full relative z-20">
        <div className="p-8 border-b border-white/5">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center shadow-[0_0_20px_rgba(20,184,166,0.4)] group-hover:scale-105 transition-transform">
              <ScanEye className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tight text-white group-hover:text-teal-400 transition-colors">VisionMind</span>
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2 hide-scrollbar">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all font-medium text-sm",
                  isActive 
                    ? "bg-teal-500/10 text-teal-400 border border-teal-500/20 shadow-[inset_0_0_20px_rgba(20,184,166,0.1)]" 
                    : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                )}
              >
                <item.icon className={cn("w-5 h-5", isActive ? "text-teal-400" : "text-slate-500")} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        
        <div className="p-6 border-t border-white/5 bg-black/20">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-white shadow-lg">
              AI
            </div>
            <div>
              <div className="text-sm font-bold text-white">Administrator</div>
              <div className="text-xs text-slate-500">Workspace Owner</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto bg-[url('/grid.svg')] bg-center relative hide-scrollbar">
        {/* Subtle background glow effect */}
        <div className="fixed top-0 left-[20%] w-[1000px] h-[500px] bg-teal-500/5 rounded-full blur-[120px] pointer-events-none -z-10" />
        <div className="fixed bottom-0 right-0 w-[800px] h-[600px] bg-emerald-500/5 rounded-full blur-[150px] pointer-events-none -z-10" />
        
        <div className="h-full relative z-10">
          {children}
        </div>
      </main>
    </div>
  );
}
