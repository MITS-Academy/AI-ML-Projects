"use client";

import { motion } from "framer-motion";
import { Activity, Droplet, Apple, ShieldCheck, HeartPulse, ArrowUpRight, ArrowDownRight, Thermometer } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Health Intelligence Analytics</h1>
          <p className="text-gray-400 mt-1">Deep dive into your biomarkers and AI-detected health trends.</p>
        </div>
        <button className="px-4 py-2 bg-primary/20 text-primary border border-primary/30 rounded-xl font-bold hover:bg-primary/30 transition-all">
          Generate Detailed PDF
        </button>
      </div>

      {/* Top Level Health Scores */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { title: "Cardiovascular Score", value: "88", unit: "%", icon: HeartPulse, color: "text-emerald-400", trend: "+2%", isGood: true },
          { title: "Metabolic Health", value: "75", unit: "%", icon: Activity, color: "text-amber-400", trend: "-1%", isGood: false },
          { title: "Blood Health", value: "79", unit: "%", icon: Droplet, color: "text-amber-400", trend: "+4%", isGood: true },
          { title: "Immune System", value: "92", unit: "%", icon: ShieldCheck, color: "text-emerald-400", trend: "+1%", isGood: true },
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6 border-t-2"
            style={{ borderTopColor: stat.color === 'text-emerald-400' ? '#10b981' : '#fbbf24' }}
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-sm font-medium text-gray-400">{stat.title}</h3>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <div className="flex items-baseline gap-1 mb-2">
              <span className="text-3xl font-bold text-white">{stat.value}</span>
              <span className="text-sm text-gray-500">{stat.unit}</span>
            </div>
            <div className={`text-xs flex items-center gap-1 font-medium ${stat.isGood ? "text-emerald-400" : "text-accent"}`}>
              {stat.isGood ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
              {stat.trend} from last report
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        {/* Key Biomarkers Status */}
        <div className="lg:col-span-2 glass-card p-6">
          <h2 className="text-xl font-bold text-white mb-6">Biomarker Status Matrix</h2>
          <div className="space-y-6">
            {[
              { category: "Hemoglobin", value: "10.9 g/dL", range: "12.0 - 15.5", status: "Below Normal", color: "bg-amber-400", percent: 40 },
              { category: "Fasting Sugar", value: "92 mg/dL", range: "70 - 100", status: "Normal", color: "bg-emerald-500", percent: 70 },
              { category: "LDL Cholesterol", value: "145 mg/dL", range: "< 100", status: "High Risk", color: "bg-accent", percent: 90 },
              { category: "Creatinine", value: "0.8 mg/dL", range: "0.6 - 1.1", status: "Normal", color: "bg-emerald-500", percent: 60 },
              { category: "Vitamin D", value: "24 ng/mL", range: "30 - 100", status: "Borderline", color: "bg-amber-400", percent: 35 },
            ].map((item, i) => (
              <div key={i} className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium text-gray-300 w-32">{item.category}</div>
                  <div className="flex-1 flex justify-center text-xs font-mono text-gray-400">{item.value} <span className="mx-2 text-white/20">|</span> Ref: {item.range}</div>
                  <div className={`w-24 text-right text-xs font-bold`} style={{ color: item.color === 'bg-accent' ? '#f43f5e' : item.color === 'bg-amber-400' ? '#fbbf24' : '#10b981' }}>
                    {item.status}
                  </div>
                </div>
                <div className="w-full h-1.5 rounded-full overflow-hidden flex bg-white/5 relative">
                  <div style={{ width: `${item.percent}%` }} className={`${item.color} h-full rounded-full transition-all duration-1000`}></div>
                  {/* Goal markers */}
                  <div className="absolute top-0 bottom-0 left-[30%] w-px bg-white/20"></div>
                  <div className="absolute top-0 bottom-0 left-[80%] w-px bg-white/20"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Recommendations Module */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Apple className="w-5 h-5 text-primary" /> Active Plans
          </h2>
          <div className="space-y-4">
            <div className="p-4 bg-primary/10 border border-primary/20 rounded-xl">
              <h4 className="font-bold text-white text-sm">Iron Supplementation</h4>
              <p className="text-xs text-gray-400 mt-1">Based on low Hemoglobin (10.9 g/dL). Take 65mg daily with Vitamin C.</p>
              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="text-primary font-medium">In Progress</span>
                <span className="text-gray-500">Week 2/6</span>
              </div>
            </div>
            
            <div className="p-4 bg-accent/10 border border-accent/20 rounded-xl">
              <h4 className="font-bold text-white text-sm">Cardio Protocol</h4>
              <p className="text-xs text-gray-400 mt-1">To address elevated LDL Cholesterol (145 mg/dL). 150 mins zone 2 cardio/week.</p>
              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="text-accent font-medium">Needs Attention</span>
                <span className="text-gray-500">0/150 mins</span>
              </div>
            </div>
            
            <button className="w-full mt-2 py-2 border border-white/10 rounded-xl text-sm font-bold text-gray-400 hover:text-white hover:bg-white/5 transition-all">
              View All Recommendations
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
