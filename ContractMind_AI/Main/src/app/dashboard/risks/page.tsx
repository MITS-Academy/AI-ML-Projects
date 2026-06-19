"use client";

import { motion } from "framer-motion";
import { ShieldAlert, AlertTriangle, Info, ShieldCheck, ArrowUpRight, ArrowDownRight } from "lucide-react";

export default function RiskCenterPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Risk Intelligence Center</h1>
          <p className="text-gray-400 mt-1">AI-driven risk scoring and anomaly detection across all active contracts.</p>
        </div>
        <button className="px-4 py-2 bg-red-500/10 text-red-400 border border-red-500/20 rounded-xl font-bold hover:bg-red-500/20 transition-all">
          Generate Risk Report
        </button>
      </div>

      {/* Top Level Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { title: "Overall Risk Score", value: "78", unit: "/ 100", icon: ShieldAlert, color: "text-amber-400", trend: "+2", isGood: false },
          { title: "High Risk Flags", value: "14", unit: "clauses", icon: AlertTriangle, color: "text-red-400", trend: "+5", isGood: false },
          { title: "Medium Risk Flags", value: "32", unit: "clauses", icon: Info, color: "text-amber-400", trend: "-1", isGood: true },
          { title: "Low Risk Flags", value: "156", unit: "clauses", icon: ShieldCheck, color: "text-emerald-400", trend: "+12", isGood: true },
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6 border-t-2"
            style={{ borderTopColor: stat.color === 'text-red-400' ? '#ef4444' : stat.color === 'text-amber-400' ? '#fbbf24' : '#10b981' }}
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-sm font-medium text-gray-400">{stat.title}</h3>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <div className="flex items-baseline gap-1 mb-2">
              <span className="text-3xl font-bold text-white">{stat.value}</span>
              <span className="text-sm text-gray-500">{stat.unit}</span>
            </div>
            <div className={`text-xs flex items-center gap-1 font-medium ${stat.isGood ? "text-emerald-400" : "text-red-400"}`}>
              {stat.isGood ? <ArrowDownRight className="w-3 h-3" /> : <ArrowUpRight className="w-3 h-3" />}
              {stat.trend} from last month
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        {/* Risk Categories */}
        <div className="lg:col-span-2 glass-card p-6">
          <h2 className="text-xl font-bold text-white mb-6">Risk by Clause Category</h2>
          <div className="space-y-6">
            {[
              { category: "Indemnification", high: 5, medium: 2, low: 10, total: 17 },
              { category: "Liability", high: 4, medium: 8, low: 20, total: 32 },
              { category: "Termination", high: 3, medium: 5, low: 40, total: 48 },
              { category: "Confidentiality", high: 1, medium: 12, low: 65, total: 78 },
              { category: "Force Majeure", high: 1, medium: 5, low: 21, total: 27 },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-32 text-sm font-medium text-gray-300">{item.category}</div>
                <div className="flex-1 h-3 rounded-full overflow-hidden flex bg-white/5">
                  <div style={{ width: `${(item.high / item.total) * 100}%` }} className="bg-red-500 h-full"></div>
                  <div style={{ width: `${(item.medium / item.total) * 100}%` }} className="bg-amber-400 h-full"></div>
                  <div style={{ width: `${(item.low / item.total) * 100}%` }} className="bg-emerald-500 h-full"></div>
                </div>
                <div className="w-8 text-right text-xs text-gray-500">{item.total}</div>
              </div>
            ))}
          </div>
          <div className="flex gap-4 mt-8 pt-6 border-t border-white/5 text-xs text-gray-400">
            <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-red-500" /> High Risk</span>
            <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-amber-400" /> Medium Risk</span>
            <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-emerald-500" /> Low Risk</span>
          </div>
        </div>

        {/* Critical Issues List */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-red-400" /> Action Required
          </h2>
          <div className="space-y-4">
            {[
              { doc: "Vendor_Agreement_Q3.pdf", issue: "Uncapped liability clause found.", age: "2h ago" },
              { doc: "Partnership_NDA.docx", issue: "Missing governing law provision.", age: "5h ago" },
              { doc: "Service_Contract_A.pdf", issue: "Termination notice period is asymmetric.", age: "1d ago" },
              { doc: "Lease_Agreement_SF.pdf", issue: "Excessive penalties on early termination.", age: "2d ago" },
            ].map((alert, i) => (
              <div key={i} className="p-4 bg-red-500/5 border border-red-500/10 rounded-xl hover:bg-red-500/10 transition-colors cursor-pointer group">
                <p className="text-sm font-bold text-white group-hover:text-red-400 transition-colors">{alert.doc}</p>
                <p className="text-xs text-gray-400 mt-1">{alert.issue}</p>
                <span className="text-[10px] text-gray-500 mt-2 block font-mono">{alert.age}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
