"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Building2, LayoutDashboard, Calculator, LineChart, Search, FileText, Settings, Bot, Menu, X, Bell, User } from 'lucide-react';

const SidebarItem = ({ icon: Icon, label, href, active }: { icon: any, label: string, href: string, active: boolean }) => (
  <Link href={href} className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
    active ? 'bg-brand-primary/20 text-brand-highlight border border-brand-primary/30' : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
  }`}>
    <Icon className="w-5 h-5" />
    <span className="font-medium text-sm">{label}</span>
  </Link>
);

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { icon: LayoutDashboard, label: 'Overview', href: '/dashboard' },
    { icon: Calculator, label: 'Valuation Engine', href: '/dashboard/valuation' },
    { icon: LineChart, label: 'Market Analytics', href: '/dashboard/analytics' },
    { icon: Search, label: 'Property Search', href: '/dashboard/search' },
    { icon: Bot, label: 'AI Insights', href: '/dashboard/ai' },
    { icon: FileText, label: 'Reports', href: '/dashboard/reports' },
    { icon: Settings, label: 'Settings', href: '/dashboard/settings' },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white flex overflow-hidden font-sans">
      
      {/* Sidebar Desktop */}
      <aside className="hidden md:flex flex-col w-64 glass-panel border-r border-white/5 h-screen sticky top-0">
        <div className="p-6 flex items-center gap-3 border-b border-white/5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-primary to-brand-highlight flex items-center justify-center shadow-lg shadow-brand-accent/20">
            <Building2 className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight">EstateMind<span className="text-brand-highlight">AI</span></span>
        </div>
        
        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
          {navItems.map((item) => (
            <SidebarItem 
              key={item.href} 
              icon={item.icon} 
              label={item.label} 
              href={item.href} 
              active={pathname === item.href} 
            />
          ))}
        </div>
        
        <div className="p-6 border-t border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
              <User className="w-5 h-5 text-gray-300" />
            </div>
            <div>
              <p className="text-sm font-semibold">Demo User</p>
              <p className="text-xs text-gray-400">Pro Plan</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Topbar */}
        <header className="h-20 glass-panel border-b border-white/5 flex items-center justify-between px-6 md:px-10 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button className="md:hidden text-gray-400 hover:text-white" onClick={() => setMobileMenuOpen(true)}>
              <Menu className="w-6 h-6" />
            </button>
            <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg w-64">
              <Search className="w-4 h-4 text-gray-400" />
              <input type="text" placeholder="Search properties..." className="bg-transparent border-none outline-none text-sm w-full text-white placeholder-gray-500" />
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-colors relative">
              <Bell className="w-5 h-5 text-gray-300" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-valuation-low rounded-full animate-pulse" />
            </button>
            <button className="px-4 py-2 rounded-lg bg-brand-primary hover:bg-brand-accent transition-colors text-sm font-semibold shadow-lg shadow-brand-primary/20">
              New Valuation
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-[#0a0a0f] relative scroll-smooth">
          {children}
        </main>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm md:hidden flex flex-col">
          <div className="p-6 flex justify-between items-center border-b border-white/10">
            <div className="flex items-center gap-3">
              <Building2 className="w-6 h-6 text-brand-highlight" />
              <span className="text-xl font-bold">EstateMindAI</span>
            </div>
            <button onClick={() => setMobileMenuOpen(false)}>
              <X className="w-6 h-6 text-gray-400" />
            </button>
          </div>
          <div className="p-4 space-y-2 flex-1">
            {navItems.map((item) => (
              <SidebarItem 
                key={item.href} 
                icon={item.icon} 
                label={item.label} 
                href={item.href} 
                active={pathname === item.href} 
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
