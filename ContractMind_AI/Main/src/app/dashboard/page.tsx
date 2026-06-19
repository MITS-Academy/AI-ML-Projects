"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Shield, FileText, AlertTriangle, CheckCircle, Clock } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Welcome back, John</h1>
          <p className="text-gray-400 mt-1">Here is the latest intelligence on your legal contracts.</p>
        </div>
        <Link href="/dashboard/contracts" className="px-4 py-2 bg-gradient-to-r from-accent to-secondary text-white rounded-xl font-bold hover:opacity-90 transition-all shadow-lg neon-glow-accent inline-block">
          + Upload Contract
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: "Total Contracts", value: "1,248", icon: FileText, color: "text-blue-400" },
          { title: "High Risk Flags", value: "12", icon: AlertTriangle, color: "text-red-400" },
          { title: "Fully Compliant", value: "84%", icon: Shield, color: "text-emerald-400" },
          { title: "Expiring Soon", value: "34", icon: Clock, color: "text-amber-400" },
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-400 font-medium">{stat.title}</h3>
              <div className={`p-2 rounded-lg bg-white/5 ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
            <p className="text-3xl font-bold text-white">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        <div className="lg:col-span-2 glass-card p-6 min-h-[400px] flex flex-col items-center justify-center border-white/5">
          <p className="text-gray-500 font-medium mb-4">Risk Distribution Analytics</p>
          <div className="w-full max-w-sm h-48 bg-gradient-to-t from-white/5 to-transparent rounded-xl border border-white/10 flex items-center justify-center">
            <span className="text-xs text-gray-600 uppercase tracking-widest">3D Chart Area</span>
          </div>
        </div>
        <div className="glass-card p-6">
          <h3 className="text-white font-bold mb-6">Recent Activity</h3>
          <div className="space-y-6">
            {[1, 2, 3, 4].map((_, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-2 h-2 mt-2 rounded-full bg-accent neon-glow-accent flex-shrink-0" />
                <div>
                  <p className="text-sm text-white font-medium">Acme Corp NDA Analyzed</p>
                  <p className="text-xs text-gray-400 mt-1">2 high risks detected in indemnification.</p>
                  <span className="text-xs text-gray-500 mt-2 block">2 hours ago</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
