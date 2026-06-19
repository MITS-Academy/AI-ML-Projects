"use client";

import { useState } from "react";
import { Search, Filter, Bookmark, Copy, ChevronDown, Check, ShieldAlert } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ClauseLibraryPage() {
  const [copied, setCopied] = useState<number | null>(null);
  const [activeFilter, setActiveFilter] = useState("All");

  const clauses = [
    { id: 1, type: "Confidentiality", risk: "Low", tags: ["Standard", "Approved"], text: "The Receiving Party agrees to hold all Confidential Information in strict confidence and to take all reasonable precautions to protect such Confidential Information, and not to divulge any such Confidential Information or any information derived therefrom to any third person..." },
    { id: 2, type: "Termination", risk: "Medium", tags: ["Negotiable"], text: "Either party may terminate this Agreement at any time with or without cause by providing at least thirty (30) days prior written notice to the other party. Upon termination, the Company shall pay all outstanding invoices within 15 days." },
    { id: 3, type: "Indemnification", risk: "High", tags: ["Requires Review"], text: "Service Provider shall indemnify, defend, and hold harmless the Client and its officers, directors, employees, and agents from and against any and all claims, losses, liabilities, damages, expenses, and costs (including reasonable attorneys' fees) arising out of or resulting from the Services provided." },
    { id: 4, type: "Force Majeure", risk: "Low", tags: ["Standard"], text: "Neither party shall be liable for any failure or delay in performance under this Agreement (other than for delay in the payment of money due and payable hereunder) to the extent said failures or delays are proximately caused by causes beyond that party's reasonable control..." },
  ];

  const handleCopy = (id: number, text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Clause Intelligence Library</h1>
          <p className="text-gray-400 mt-1">Search, compare, and copy standard legal clauses extracted from your contracts.</p>
        </div>
        <button className="px-4 py-2 bg-white/10 text-white rounded-xl font-bold hover:bg-white/20 transition-all">
          Generate New Clause
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-6 mb-8">
        <div className="relative flex-1">
          <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input 
            type="text" 
            placeholder="Search for clauses by text, type, or tag..." 
            className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-accent/50 focus:bg-white/5 transition-all shadow-lg"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {["All", "Confidentiality", "Termination", "Indemnification", "Liability", "Standard", "High Risk"].map((filter) => (
            <button 
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors border ${
                activeFilter === filter ? "bg-accent/20 border-accent/30 text-accent" : "bg-white/5 border-white/5 text-gray-400 hover:text-white"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {clauses.map((clause, i) => (
          <motion.div 
            key={clause.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6 border-white/5 hover:border-accent/30 transition-colors group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <h3 className="text-lg font-bold text-white">{clause.type} Clause</h3>
                {clause.risk === "High" && <span className="flex items-center gap-1 px-2 py-1 rounded text-xs font-bold bg-red-500/10 text-red-400"><ShieldAlert className="w-3 h-3" /> High Risk</span>}
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => handleCopy(clause.id, clause.text)}
                  className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                  title="Copy Clause"
                >
                  {copied === clause.id ? <Check className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
                </button>
                <button className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors" title="Save to favorites">
                  <Bookmark className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <p className="text-gray-300 leading-relaxed font-mono text-sm bg-black/40 p-4 rounded-lg border border-white/5">
              "{clause.text}"
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {clause.tags.map(tag => (
                <span key={tag} className="px-2.5 py-1 bg-white/5 border border-white/10 rounded text-xs text-gray-400 font-medium">
                  {tag}
                </span>
              ))}
              <span className="px-2.5 py-1 bg-transparent border-none rounded text-xs text-gray-500 font-medium ml-auto flex items-center gap-1 cursor-pointer hover:text-gray-300">
                Found in 12 contracts <ChevronDown className="w-3 h-3" />
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
