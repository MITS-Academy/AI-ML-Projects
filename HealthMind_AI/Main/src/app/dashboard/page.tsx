"use client";

import { motion } from "framer-motion";
import { Activity, Droplet, Heart, Apple, ShieldCheck, ArrowRight, Upload, FileText } from "lucide-react";
import Link from "next/link";

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Health Overview</h1>
          <p className="text-gray-400 mt-1">Your latest medical insights and AI health tracking.</p>
        </div>
        <Link href="/dashboard/reports" className="px-5 py-2.5 bg-primary text-white rounded-xl font-bold hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(20,184,166,0.3)] flex items-center gap-2">
          <Upload className="w-5 h-5" /> Upload Report
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: "Overall Health", value: "82", unit: "/ 100", icon: ShieldCheck, color: "text-primary" },
          { title: "Heart Rate", value: "72", unit: "bpm", icon: Heart, color: "text-accent" },
          { title: "Blood Sugar", value: "92", unit: "mg/dL", icon: Droplet, color: "text-red-400" },
          { title: "Active Calories", value: "640", unit: "kcal", icon: Activity, color: "text-orange-400" },
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6 border border-white/5"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-400 font-medium text-sm">{stat.title}</h3>
              <div className={`p-2 rounded-lg bg-white/5 ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
            <div className="flex items-baseline gap-1">
              <p className="text-3xl font-bold text-white">{stat.value}</p>
              <span className="text-sm text-gray-500 font-medium">{stat.unit}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-white mb-2">AI Health Summary</h3>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">Based on your last 3 medical reports, your cholesterol levels have improved significantly. However, your Vitamin D remains slightly below the optimal range.</p>
          </div>
          
          <div className="p-4 bg-primary/10 border border-primary/20 rounded-xl flex items-start gap-4">
            <div className="p-2 bg-primary/20 text-primary rounded-full mt-1">
              <Apple className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">Recommendation</h4>
              <p className="text-sm text-gray-400 mt-1">Increase intake of Vitamin D rich foods or consider a supplement. Try getting 15 minutes of morning sunlight daily.</p>
            </div>
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="text-lg font-bold text-white mb-6">Recent Reports</h3>
          <div className="space-y-4">
            {[
              { name: "Annual Blood Test", date: "Oct 12, 2026", status: "Analyzed" },
              { name: "Lipid Profile", date: "Sep 04, 2026", status: "Analyzed" },
              { name: "Cardiology Report", date: "Jul 22, 2026", status: "Pending" },
            ].map((report, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer border border-transparent hover:border-white/5">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/5 rounded-lg text-secondary">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{report.name}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{report.date}</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-500" />
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2 border border-white/10 rounded-xl text-sm font-bold text-gray-400 hover:text-white hover:bg-white/5 transition-all">
            View All Reports
          </button>
        </div>
      </div>
    </div>
  );
}
