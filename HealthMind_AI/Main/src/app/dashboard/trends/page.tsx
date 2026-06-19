"use client";

import { motion } from "framer-motion";
import { TrendingUp, Activity, Droplet, Calendar, Filter } from "lucide-react";

export default function TrendsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Health Trends</h1>
          <p className="text-gray-400 mt-1">Track your vital biomarkers over time and visualize progress.</p>
        </div>
        <div className="flex gap-4">
          <button className="px-4 py-2 bg-white/5 border border-white/10 text-white rounded-lg flex items-center gap-2 text-sm hover:bg-white/10">
            <Calendar className="w-4 h-4" /> Last 6 Months
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Blood Sugar Trend */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-accent" /> Blood Sugar Trends
            </h2>
            <button className="p-2 text-gray-400 hover:text-white transition-colors"><Filter className="w-4 h-4" /></button>
          </div>
          
          <div className="h-64 flex items-end gap-2 border-b border-l border-white/10 p-4 relative">
            {/* Y-axis labels */}
            <div className="absolute left-[-25px] bottom-4 text-xs text-gray-500">70</div>
            <div className="absolute left-[-30px] top-1/2 text-xs text-gray-500">100</div>
            <div className="absolute left-[-30px] top-4 text-xs text-gray-500">130</div>
            
            {/* Trend Bars/Graph Mockup */}
            {[
              { month: "Jan", val: 110, color: "bg-amber-400" },
              { month: "Feb", val: 115, color: "bg-accent" },
              { month: "Mar", val: 105, color: "bg-amber-400" },
              { month: "Apr", val: 98, color: "bg-emerald-400" },
              { month: "May", val: 95, color: "bg-emerald-400" },
              { month: "Jun", val: 92, color: "bg-emerald-400" },
            ].map((data, i) => (
              <div key={i} className="flex-1 flex flex-col items-center justify-end h-full relative group">
                <div 
                  className={`w-full max-w-[40px] rounded-t-lg transition-all duration-500 ${data.color} opacity-80 group-hover:opacity-100 relative`}
                  style={{ height: `${(data.val / 130) * 100}%` }}
                >
                  {/* Tooltip */}
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black/80 px-2 py-1 rounded text-xs font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {data.val} mg/dL
                  </div>
                </div>
                <div className="text-xs text-gray-400 mt-2">{data.month}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Cholesterol Trend */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Droplet className="w-5 h-5 text-amber-400" /> LDL Cholesterol
            </h2>
            <button className="p-2 text-gray-400 hover:text-white transition-colors"><Filter className="w-4 h-4" /></button>
          </div>
          
          <div className="h-64 flex items-end gap-2 border-b border-l border-white/10 p-4 relative">
             <div className="absolute left-[-25px] bottom-4 text-xs text-gray-500">100</div>
            <div className="absolute left-[-30px] top-1/2 text-xs text-gray-500">140</div>
            <div className="absolute left-[-30px] top-4 text-xs text-gray-500">180</div>
            
            {[
              { month: "Jan", val: 165, color: "bg-accent" },
              { month: "Feb", val: 160, color: "bg-accent" },
              { month: "Mar", val: 155, color: "bg-amber-400" },
              { month: "Apr", val: 150, color: "bg-amber-400" },
              { month: "May", val: 148, color: "bg-amber-400" },
              { month: "Jun", val: 145, color: "bg-amber-400" },
            ].map((data, i) => (
              <div key={i} className="flex-1 flex flex-col items-center justify-end h-full relative group">
                <div 
                  className={`w-full max-w-[40px] rounded-t-lg transition-all duration-500 ${data.color} opacity-80 group-hover:opacity-100`}
                  style={{ height: `${(data.val / 180) * 100}%` }}
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black/80 px-2 py-1 rounded text-xs font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {data.val} mg/dL
                  </div>
                </div>
                <div className="text-xs text-gray-400 mt-2">{data.month}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
      
      {/* Timeline Analysis */}
      <div className="glass-card p-6 mt-6">
        <h2 className="text-xl font-bold text-white mb-6">Historical AI Analysis</h2>
        <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
          {[
            { date: "June 2026", insight: "Cholesterol levels have decreased by 5 mg/dL. Good progress on the new diet.", status: "positive" },
            { date: "March 2026", insight: "Blood sugar stabilized within the normal range. Hemoglobin dropped slightly.", status: "mixed" },
            { date: "January 2026", insight: "Initial report showed elevated fasting sugar and high LDL cholesterol.", status: "negative" }
          ].map((item, i) => (
            <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className={`flex items-center justify-center w-10 h-10 rounded-full border-4 border-background shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-lg ${
                item.status === 'positive' ? 'bg-emerald-500' : item.status === 'mixed' ? 'bg-amber-400' : 'bg-accent'
              }`}>
                <TrendingUp className="w-4 h-4 text-background" />
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-4 rounded-xl border-white/5">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-bold text-white">{item.date}</h4>
                </div>
                <p className="text-sm text-gray-400">{item.insight}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
