"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, FileText, Library, ShieldAlert, CheckCircle, 
  Bot, BarChart3, Settings, Users, FileSignature, Menu, Bell, Search, Scale, X, MessageSquare, AlertTriangle, Zap
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: FileText, label: "Contracts", href: "/dashboard/contracts" },
  { icon: Library, label: "Clause Library", href: "/dashboard/clauses" },
  { icon: ShieldAlert, label: "Risk Center", href: "/dashboard/risks" },
  { icon: CheckCircle, label: "Compliance", href: "/dashboard/compliance" },
  { icon: Bot, label: "AI Assistant", href: "/dashboard/assistant" },
  { icon: FileSignature, label: "Reports", href: "/dashboard/reports" },
  { icon: BarChart3, label: "Analytics", href: "/dashboard/analytics" },
  { icon: Users, label: "Team Workspace", href: "/dashboard/team" },
  { icon: Settings, label: "Settings", href: "/dashboard/settings" },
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

  return (
    <div className="flex h-screen bg-black overflow-hidden selection:bg-accent/30">
      {/* Background gradients for the whole dashboard */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-[150px]" />
      </div>

      {/* Sidebar */}
      <motion.aside 
        initial={{ width: 280 }}
        animate={{ width: sidebarOpen ? 280 : 80 }}
        className="glass-sidebar h-full flex flex-col relative z-20 flex-shrink-0 transition-all duration-300"
      >
        <div className="p-6 flex items-center justify-between">
          {sidebarOpen ? (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-secondary flex items-center justify-center shadow-[0_0_15px_rgba(139,92,246,0.5)]">
                <Scale className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">ContractMind</span>
            </div>
          ) : (
            <div className="w-8 h-8 mx-auto rounded-lg bg-gradient-to-br from-accent to-secondary flex items-center justify-center shadow-[0_0_15px_rgba(139,92,246,0.5)]">
              <Scale className="w-5 h-5 text-white" />
            </div>
          )}
        </div>

        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1 scrollbar-hide">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <div className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all group relative overflow-hidden ${
                  isActive ? "bg-white/10 text-white border border-white/10" : "text-gray-400 hover:bg-white/5 hover:text-gray-200"
                }`}>
                  {isActive && (
                    <motion.div layoutId="activeNav" className="absolute inset-0 bg-gradient-to-r from-accent/20 to-transparent opacity-50 pointer-events-none" />
                  )}
                  <item.icon className={`w-5 h-5 flex-shrink-0 ${isActive ? "text-accent drop-shadow-[0_0_8px_rgba(139,92,246,0.8)]" : "group-hover:text-gray-300"}`} />
                  {sidebarOpen && <span className="font-medium text-sm whitespace-nowrap z-10">{item.label}</span>}
                </div>
              </Link>
            );
          })}
        </div>

        <div className="p-4 border-t border-white/5">
          <div className={`flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/5 cursor-pointer hover:bg-white/10 transition-colors ${!sidebarOpen && "justify-center px-0"}`}>
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-accent flex items-center justify-center flex-shrink-0">
              <span className="text-xs font-bold text-white">JD</span>
            </div>
            {sidebarOpen && (
              <div className="overflow-hidden">
                <p className="text-sm font-bold text-white truncate">John Doe</p>
                <p className="text-xs text-gray-400 truncate">General Counsel</p>
              </div>
            )}
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col relative z-10 h-screen overflow-hidden">
        {/* Top Header */}
        <header className="h-20 glass-nav flex items-center justify-between px-8 flex-shrink-0">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 rounded-xl hover:bg-white/10 text-gray-400 hover:text-white transition-colors">
              <Menu className="w-5 h-5" />
            </button>
            <div className="relative group">
              <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2 group-focus-within:text-accent transition-colors" />
              <input 
                type="text" 
                placeholder="Search contracts, clauses, or ask AI..." 
                className="w-96 bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-accent/50 focus:bg-white/10 transition-all placeholder:text-gray-500"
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
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.8)]"></span>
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
                      <h3 className="font-bold text-white">Notifications</h3>
                      <button className="text-xs text-accent hover:text-white transition-colors">Mark all read</button>
                    </div>
                    <div className="max-h-[300px] overflow-y-auto">
                      <div className="p-4 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer">
                        <div className="flex gap-3">
                          <div className="p-2 rounded-lg bg-red-500/10 text-red-400 h-fit"><AlertTriangle className="w-4 h-4" /></div>
                          <div>
                            <p className="text-sm text-white font-medium">High Risk Detected</p>
                            <p className="text-xs text-gray-400 mt-1">Uncapped liability found in Vendor NDA.</p>
                            <p className="text-xs text-gray-500 mt-2">Just now</p>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer">
                        <div className="flex gap-3">
                          <div className="p-2 rounded-lg bg-accent/10 text-accent h-fit"><Bot className="w-4 h-4" /></div>
                          <div>
                            <p className="text-sm text-white font-medium">Analysis Complete</p>
                            <p className="text-xs text-gray-400 mt-1">Employment Contract v2 has been parsed.</p>
                            <p className="text-xs text-gray-500 mt-2">2h ago</p>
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
              className="px-4 py-2 bg-accent/20 border border-accent/30 text-accent rounded-full text-sm font-bold hover:bg-accent/30 transition-colors flex items-center gap-2"
            >
              <Bot className="w-4 h-4" /> AI Copilot
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-8 relative">
          <div className="max-w-7xl mx-auto h-full">
            {children}
          </div>
        </main>
      </div>

      {/* AI Copilot Slide-over Panel */}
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
              <div className="p-6 border-b border-white/10 flex justify-between items-center bg-gradient-to-r from-accent/20 to-transparent">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-accent neon-glow-accent"><Bot className="w-5 h-5 text-white" /></div>
                  <div>
                    <h2 className="text-lg font-bold text-white tracking-tight">Legal AI Copilot</h2>
                    <p className="text-xs text-accent font-medium">Powered by ContractMind</p>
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
                    Are there any non-compete clauses in the new ACME contract?
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center flex-shrink-0 text-white"><Bot className="w-5 h-5" /></div>
                  <div className="bg-accent/20 border border-accent/30 p-4 rounded-2xl rounded-tl-none text-sm text-white">
                    Yes. Section 5.2 contains a non-compete clause restricting business activities for 12 months post-termination.
                    <div className="mt-3 p-3 bg-black/40 rounded-lg border border-white/5 text-xs text-gray-300 font-mono">
                      "5.2 Employee agrees not to engage in competing business within a 50-mile radius for 12 months..."
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 border-t border-white/10 bg-white/5">
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Ask about your contracts..." 
                    className="w-full bg-black/50 border border-white/10 rounded-xl py-3 pl-4 pr-12 text-sm text-white focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 transition-all"
                  />
                  <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors">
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
