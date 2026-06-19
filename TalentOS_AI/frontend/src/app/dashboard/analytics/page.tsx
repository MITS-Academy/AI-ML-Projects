"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  BarChart, TrendingUp, Users, Briefcase, Clock, Target, 
  ArrowUpRight, ArrowDownRight, Brain, FileText, Zap, Activity
} from "lucide-react";

const miniBarData = [35, 58, 42, 70, 55, 80, 65, 90, 72, 85, 68, 95];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const pipelineStages = [
  { stage: "Applied", count: 248, color: "bg-blue-500", width: "100%" },
  { stage: "AI Screened", count: 186, color: "bg-purple-500", width: "75%" },
  { stage: "Phone Screen", count: 94, color: "bg-indigo-500", width: "38%" },
  { stage: "Technical Interview", count: 52, color: "bg-cyan-500", width: "21%" },
  { stage: "Final Round", count: 28, color: "bg-teal-500", width: "11%" },
  { stage: "Offer Extended", count: 12, color: "bg-green-500", width: "5%" },
];

const topSkills = [
  { skill: "React / Next.js", demand: 94, supply: 67 },
  { skill: "Python / ML", demand: 88, supply: 45 },
  { skill: "TypeScript", demand: 82, supply: 71 },
  { skill: "AWS / Cloud", demand: 76, supply: 38 },
  { skill: "Node.js", demand: 71, supply: 62 },
  { skill: "Docker / K8s", demand: 65, supply: 29 },
];

const recentActivity = [
  { action: "AI matched 5 candidates", target: "Senior React Engineer", time: "12 min ago", icon: Brain, color: "text-primary" },
  { action: "Resume parsed", target: "pranav_gauttam_resume.pdf", time: "28 min ago", icon: FileText, color: "text-green-400" },
  { action: "New job posted", target: "ML Engineer", time: "1 hour ago", icon: Briefcase, color: "text-purple-400" },
  { action: "Copilot query answered", target: "Find React devs with AWS", time: "2 hours ago", icon: Zap, color: "text-amber-400" },
];

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("30d");

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center">
            <BarChart className="w-8 h-8 text-primary mr-3" />
            Hiring Analytics
          </h1>
          <p className="text-gray-400 mt-2">Real-time intelligence across your entire recruitment pipeline.</p>
        </div>
        <div className="flex bg-black/30 border border-gray-800 rounded-xl overflow-hidden">
          {["7d", "30d", "90d", "1y"].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                timeRange === range 
                  ? "bg-primary text-white" 
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {[
          { label: "Total Candidates", value: "248", change: "+18%", up: true, icon: Users, accent: "from-blue-500 to-blue-600" },
          { label: "Open Positions", value: "12", change: "+3", up: true, icon: Briefcase, accent: "from-purple-500 to-purple-600" },
          { label: "Avg. Time to Fill", value: "18d", change: "-4d", up: true, icon: Clock, accent: "from-teal-500 to-teal-600" },
          { label: "AI Match Rate", value: "87%", change: "+5%", up: true, icon: Target, accent: "from-amber-500 to-amber-600" },
        ].map((kpi, i) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass-card p-6 relative overflow-hidden group"
          >
            <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${kpi.accent} opacity-10 rounded-full -translate-y-6 translate-x-6 group-hover:opacity-20 transition-opacity`} />
            <div className="flex items-center justify-between mb-4 relative z-10">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${kpi.accent} flex items-center justify-center shadow-lg`}>
                <kpi.icon className="w-6 h-6 text-white" />
              </div>
              <span className={`flex items-center text-sm font-bold ${kpi.up ? "text-green-400" : "text-red-400"}`}>
                {kpi.up ? <ArrowUpRight className="w-4 h-4 mr-1" /> : <ArrowDownRight className="w-4 h-4 mr-1" />}
                {kpi.change}
              </span>
            </div>
            <p className="text-3xl font-bold text-white relative z-10">{kpi.value}</p>
            <p className="text-sm text-gray-400 mt-1 relative z-10">{kpi.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Hiring Velocity Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 glass-card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white flex items-center">
              <Activity className="w-5 h-5 mr-2 text-primary" />
              Hiring Velocity
            </h3>
            <span className="text-xs text-gray-500">Candidates per month</span>
          </div>
          <div className="flex items-end justify-between h-48 gap-2">
            {miniBarData.map((value, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${value}%` }}
                  transition={{ delay: 0.4 + i * 0.05, duration: 0.6, ease: "easeOut" }}
                  className={`w-full rounded-t-md ${
                    i === miniBarData.length - 1 
                      ? "bg-gradient-to-t from-primary to-blue-400 shadow-lg shadow-primary/20" 
                      : "bg-gradient-to-t from-gray-800 to-gray-700 hover:from-primary/40 hover:to-primary/60"
                  } transition-colors cursor-pointer relative group`}
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 border border-gray-700 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {value} hires
                  </div>
                </motion.div>
                <span className="text-[10px] text-gray-500">{months[i]}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-6"
        >
          <h3 className="text-lg font-bold text-white mb-4 flex items-center">
            <Zap className="w-5 h-5 mr-2 text-primary" />
            Recent Activity
          </h3>
          <div className="space-y-4">
            {recentActivity.map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer">
                <div className={`w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 ${item.color}`}>
                  <item.icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-200 truncate">{item.action}</p>
                  <p className="text-xs text-gray-500 truncate">{item.target}</p>
                  <p className="text-xs text-gray-600 mt-1">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Hiring Pipeline Funnel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-6"
        >
          <h3 className="text-lg font-bold text-white mb-6 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-primary" />
            Hiring Pipeline Funnel
          </h3>
          <div className="space-y-4">
            {pipelineStages.map((stage, i) => (
              <div key={stage.stage} className="space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-300 font-medium">{stage.stage}</span>
                  <span className="text-white font-bold">{stage.count}</span>
                </div>
                <div className="h-3 bg-gray-800/50 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: stage.width }}
                    transition={{ delay: 0.6 + i * 0.08, duration: 0.8, ease: "easeOut" }}
                    className={`h-full ${stage.color} rounded-full`}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Skill Gap Analysis */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-card p-6"
        >
          <h3 className="text-lg font-bold text-white mb-6 flex items-center">
            <Brain className="w-5 h-5 mr-2 text-primary" />
            Skill Gap Analysis
          </h3>
          <div className="space-y-5">
            {topSkills.map((item) => (
              <div key={item.skill} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-300 font-medium">{item.skill}</span>
                  <span className="text-xs text-gray-500">
                    Demand <span className="text-primary font-bold">{item.demand}%</span> · Supply <span className="text-green-400 font-bold">{item.supply}%</span>
                  </span>
                </div>
                <div className="relative h-2.5 bg-gray-800/50 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.demand}%` }}
                    transition={{ delay: 0.7, duration: 0.8 }}
                    className="absolute h-full bg-primary/30 rounded-full"
                  />
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.supply}%` }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                    className="absolute h-full bg-green-500 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-6 mt-6 text-xs text-gray-500">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-primary/30"></div> Market Demand
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div> Your Talent Supply
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
