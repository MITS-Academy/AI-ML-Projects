"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  Briefcase, 
  Brain, 
  MessageSquare, 
  BarChart, 
  Settings,
  Bell,
  Search
} from "lucide-react";
import { motion } from "framer-motion";

const sidebarLinks = [
  { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { name: "Candidates", href: "/dashboard/candidates", icon: Users },
  { name: "Resume Parsing", href: "/dashboard/resumes", icon: FileText },
  { name: "Job Descriptions", href: "/dashboard/jobs", icon: Briefcase },
  { name: "Semantic Match", href: "/dashboard/matching", icon: Brain },
  { name: "Recruiter Copilot", href: "/dashboard/copilot", icon: MessageSquare },
  { name: "Analytics", href: "/dashboard/analytics", icon: BarChart },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isNotificationsOpen, setNotificationsOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#0a0a0f] text-gray-100 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 glass border-r border-gray-800/50 flex flex-col">
        <div className="p-6">
          <Link href="/" className="flex items-center space-x-2">
            <Brain className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold tracking-tight text-white">TalentOS AI</span>
          </Link>
        </div>
        
        <nav className="flex-1 px-4 space-y-2 overflow-y-auto mt-4">
          {sidebarLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link key={link.name} href={link.href}>
                <motion.div
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive 
                      ? "bg-primary/10 text-primary border border-primary/20" 
                      : "text-gray-400 hover:text-gray-100 hover:bg-white/5"
                  }`}
                >
                  <link.icon className={`w-5 h-5 ${isActive ? "text-primary" : ""}`} />
                  <span className="font-medium">{link.name}</span>
                </motion.div>
              </Link>
            );
          })}
        </nav>
        
        <div className="p-6 border-t border-gray-800/50">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 p-[2px]">
              <div className="w-full h-full bg-[#0a0a0f] rounded-full flex items-center justify-center">
                <span className="text-sm font-bold">HR</span>
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-white">HR Admin</p>
              <p className="text-xs text-gray-400">Enterprise Plan</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative z-0">
        {/* Top Header */}
        <header className="h-20 glass border-b border-gray-800/50 flex items-center justify-between px-8 z-10">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search candidates, skills, or jobs..." 
              className="w-full bg-black/20 border border-gray-800 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-gray-200 placeholder-gray-500 transition-all"
            />
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <button 
                onClick={() => setNotificationsOpen(!isNotificationsOpen)}
                className="p-2 rounded-full hover:bg-white/5 text-gray-400 transition-colors relative"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
              </button>
              
              {/* Notifications Dropdown */}
              {isNotificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 glass-card rounded-xl border border-gray-800 shadow-xl z-50 overflow-hidden">
                  <div className="p-4 border-b border-gray-800 bg-white/5">
                    <h3 className="font-semibold text-white">Notifications</h3>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    <div className="p-4 border-b border-gray-800/50 hover:bg-white/5 transition-colors cursor-pointer">
                      <div className="flex items-start">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center mr-3 mt-1">
                          <Brain className="w-4 h-4 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-200">AI matched 3 high-fit candidates for <span className="font-semibold text-white">Frontend Engineer</span></p>
                          <p className="text-xs text-gray-500 mt-1">2 mins ago</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 border-b border-gray-800/50 hover:bg-white/5 transition-colors cursor-pointer">
                      <div className="flex items-start">
                        <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center mr-3 mt-1">
                          <FileText className="w-4 h-4 text-green-400" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-200">New resume successfully parsed and added to Talent Pool</p>
                          <p className="text-xs text-gray-500 mt-1">1 hour ago</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 hover:bg-white/5 transition-colors cursor-pointer">
                      <div className="flex items-start">
                        <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center mr-3 mt-1">
                          <Briefcase className="w-4 h-4 text-blue-400" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-200">New Job Description created: <span className="font-semibold text-white">Data Scientist</span></p>
                          <p className="text-xs text-gray-500 mt-1">3 hours ago</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-3 border-t border-gray-800 text-center bg-white/5 hover:bg-white/10 cursor-pointer transition-colors">
                    <span className="text-xs text-primary font-medium">View all notifications</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-8 relative">
          {/* Subtle background glow for main content */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
          {children}
        </div>
      </main>
    </div>
  );
}
