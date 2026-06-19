"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, FileText, Activity, TrendingUp, Settings, 
  Bot, HeartPulse, Menu, Bell, Search, User, Droplet, Apple, MessageSquare, Zap, X, ShieldAlert
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const sidebarLinks = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Medical Reports", href: "/dashboard/reports", icon: FileText },
  { name: "Health Analytics", href: "/dashboard/analytics", icon: Activity },
  { name: "Trends", href: "/dashboard/trends", icon: TrendingUp },
  { name: "Recommendations", href: "/dashboard/recommendations", icon: HeartPulse },
  { name: "AI Assistant", href: "/dashboard/assistant", icon: Bot },
  { name: "Family Profiles", href: "/dashboard/family", icon: User },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <AnimatePresence mode="wait">
        {sidebarOpen && (
          <motion.aside 
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 280, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            className="glass-sidebar h-full flex flex-col z-20 flex-shrink-0"
          >
            <div className="p-6 flex items-center gap-3">
              <div className="p-2 bg-primary/20 rounded-xl neon-glow-primary">
                <HeartPulse className="w-6 h-6 text-primary" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">HealthMind<span className="text-primary">AI</span></span>
            </div>

            <div className="px-4 py-2">
              <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4 ml-2">Main Menu</div>
              <nav className="space-y-1">
                {sidebarLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link key={link.name} href={link.href}>
                      <div className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                        isActive 
                          ? "bg-primary/20 text-primary font-bold border border-primary/30 shadow-[0_0_15px_rgba(20,184,166,0.15)]" 
                          : "text-gray-400 hover:text-white hover:bg-white/5"
                      }`}>
                        <link.icon className={`w-5 h-5 ${isActive ? "text-primary" : "text-gray-500"}`} />
                        <span className="text-sm">{link.name}</span>
                      </div>
                    </Link>
                  );
                })}
              </nav>
            </div>
            
            <div className="mt-auto p-6">
              <div className="glass-card p-4 border border-primary/20 bg-gradient-to-br from-primary/10 to-transparent">
                <div className="flex items-center gap-2 mb-2">
                  <Droplet className="w-4 h-4 text-secondary" />
                  <span className="text-xs font-bold text-white">Hydration Goal</span>
                </div>
                <div className="w-full bg-black/50 h-2 rounded-full overflow-hidden mb-2">
                  <div className="bg-secondary h-full w-[65%] rounded-full shadow-[0_0_10px_rgba(14,165,233,0.8)]"></div>
                </div>
                <div className="text-[10px] text-gray-400 text-right">1.3L / 2.0L</div>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Top Header */}
        <header className="glass-nav h-20 px-8 flex items-center justify-between z-10 sticky top-0">
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-xl hover:bg-white/10 text-gray-400 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="relative hidden md:block w-96">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Search medical reports, insights..." 
                className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <button 
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="relative p-2 rounded-xl hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full animate-pulse shadow-[0_0_8px_rgba(244,63,94,0.8)]"></span>
              </button>

              <AnimatePresence>
                {notificationsOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-80 glass-card border border-white/10 shadow-2xl overflow-hidden z-50"
                  >
                    <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
                      <h3 className="font-bold text-white">Health Alerts</h3>
                      <button className="text-xs text-primary hover:text-white transition-colors">Mark read</button>
                    </div>
                    <div className="max-h-[300px] overflow-y-auto">
                      <div className="p-4 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer">
                        <div className="flex gap-3">
                          <div className="p-2 rounded-lg bg-red-500/10 text-red-400 h-fit"><ShieldAlert className="w-4 h-4" /></div>
                          <div>
                            <p className="text-sm text-white font-medium">Abnormal Level Detected</p>
                            <p className="text-xs text-gray-400 mt-1">Fasting sugar is 110 mg/dL (Borderline).</p>
                            <p className="text-xs text-gray-500 mt-2">Just now</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button 
              onClick={() => setCopilotOpen(!copilotOpen)}
              className="px-4 py-2 bg-primary/20 border border-primary/30 text-primary rounded-full text-sm font-bold hover:bg-primary/30 transition-colors flex items-center gap-2"
            >
              <Bot className="w-4 h-4" /> Ask AI
            </button>

            <div className="relative">
              <div 
                onClick={() => setProfileOpen(!profileOpen)}
                className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary p-[2px] cursor-pointer"
              >
                <div className="w-full h-full bg-background rounded-full flex items-center justify-center text-sm font-bold text-white border-2 border-background">
                  JD
                </div>
              </div>

              <AnimatePresence>
                {profileOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-48 glass-card border border-white/10 shadow-2xl overflow-hidden z-50 py-2"
                  >
                    <Link href="/dashboard/family" className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5">Family Profiles</Link>
                    <Link href="/dashboard/settings" className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5">Settings</Link>
                    <div className="h-px bg-white/10 my-1" />
                    <button className="w-full text-left px-4 py-2 text-sm text-accent hover:bg-accent/10">Sign out</button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-8 relative">
          <div className="max-w-7xl mx-auto h-full">
            {children}
          </div>
        </main>
      </div>

      {/* AI Copilot Slide-over */}
      <AnimatePresence>
        {copilotOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCopilotOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            />
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 w-[400px] h-full glass-card border-l border-white/10 z-50 flex flex-col"
            >
              <div className="p-6 border-b border-white/10 flex justify-between items-center bg-gradient-to-r from-primary/20 to-transparent">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary neon-glow-primary"><Bot className="w-5 h-5 text-white" /></div>
                  <div>
                    <h2 className="text-lg font-bold text-white tracking-tight">Health Copilot</h2>
                    <p className="text-xs text-primary font-medium">Powered by HealthMind AI</p>
                  </div>
                </div>
                <button onClick={() => setCopilotOpen(false)} className="text-gray-400 hover:text-white transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 p-6 overflow-y-auto flex flex-col gap-4">
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 text-white font-bold text-xs">JD</div>
                  <div className="bg-white/10 p-4 rounded-2xl rounded-tl-none text-sm text-gray-200">
                    What does HbA1c mean on my latest report?
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0 text-white"><Bot className="w-5 h-5" /></div>
                  <div className="bg-primary/20 border border-primary/30 p-4 rounded-2xl rounded-tl-none text-sm text-white">
                    HbA1c measures your average blood sugar levels over the past 3 months. Your recent value is 5.2%, which is within the normal healthy range (below 5.7%).
                  </div>
                </div>
              </div>

              <div className="p-4 border-t border-white/10 bg-white/5">
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Ask about your health metrics..." 
                    className="w-full bg-black/50 border border-white/10 rounded-xl py-3 pl-4 pr-12 text-sm text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
                  />
                  <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                    <Zap className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
