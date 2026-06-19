"use client";

import { motion } from "framer-motion";
import { Users, FileText, CheckCircle, TrendingUp, TrendingDown } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Mon", candidates: 120, shortlisted: 30 },
  { name: "Tue", candidates: 200, shortlisted: 45 },
  { name: "Wed", candidates: 150, shortlisted: 40 },
  { name: "Thu", candidates: 280, shortlisted: 60 },
  { name: "Fri", candidates: 350, shortlisted: 85 },
  { name: "Sat", candidates: 190, shortlisted: 50 },
  { name: "Sun", candidates: 400, shortlisted: 110 },
];

export default function DashboardOverview() {
  const stats = [
    { title: "Total Candidates", value: "2,405", trend: "+12.5%", icon: Users, positive: true },
    { title: "Resumes Screened (AI)", value: "1,890", trend: "+24.0%", icon: FileText, positive: true },
    { title: "Avg. Match Score", value: "86%", trend: "-2.5%", icon: CheckCircle, positive: false },
    { title: "Time to Hire", value: "14 Days", trend: "-30%", icon: TrendingDown, positive: true },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Welcome to TalentOS AI</h1>
        <p className="text-gray-400">Here's what's happening in your recruitment pipeline today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass-card p-6 relative overflow-hidden"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-sm font-medium text-gray-400 mb-1">{stat.title}</p>
                <h3 className="text-3xl font-bold text-white">{stat.value}</h3>
              </div>
              <div className="p-3 bg-white/5 rounded-xl">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <span className={`text-sm font-medium flex items-center ${stat.positive ? "text-green-400" : "text-red-400"}`}>
                {stat.positive ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
                {stat.trend}
              </span>
              <span className="text-sm text-gray-500">vs last month</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Analytics Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="glass-card p-6"
      >
        <h3 className="text-xl font-bold text-white mb-6">Pipeline Activity</h3>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorCandidates" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorShortlisted" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
              <XAxis dataKey="name" stroke="#ffffff50" tick={{ fill: '#ffffff80' }} axisLine={false} />
              <YAxis stroke="#ffffff50" tick={{ fill: '#ffffff80' }} axisLine={false} tickLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#ffffff20', borderRadius: '8px', color: '#fff' }}
                itemStyle={{ color: '#e2e8f0' }}
              />
              <Area type="monotone" dataKey="candidates" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorCandidates)" />
              <Area type="monotone" dataKey="shortlisted" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorShortlisted)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
}
