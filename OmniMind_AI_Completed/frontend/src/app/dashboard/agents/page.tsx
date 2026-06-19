"use client";

import React, { useState } from 'react';
import { Bot, Code2, LineChart, FileText, Search, Plus, CheckCircle2, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AgentsPage() {
  const [agentStates, setAgentStates] = useState<Record<string, string>>({});

  const agents = [
    { name: "Research Assistant", role: "Web Search & Synthesizer", icon: Search, color: "text-blue-400", bg: "bg-blue-500/20" },
    { name: "Code Interpreter", role: "Python & TS Developer", icon: Code2, color: "text-green-400", bg: "bg-green-500/20" },
    { name: "Data Analyst", role: "CSV & Excel Processor", icon: LineChart, color: "text-purple-400", bg: "bg-purple-500/20" },
    { name: "Content Writer", role: "SEO & Copywriting", icon: FileText, color: "text-orange-400", bg: "bg-orange-500/20" },
  ];

  const deployAgent = (name: string) => {
    setAgentStates(prev => ({ ...prev, [name]: "deploying" }));
    setTimeout(() => {
      setAgentStates(prev => ({ ...prev, [name]: "running" }));
    }, 1500);
  };

  const stopAgent = (name: string) => {
    setAgentStates(prev => ({ ...prev, [name]: "idle" }));
  };

  const getAgentStatus = (name: string) => agentStates[name] || "idle";

  return (
    <div className="p-8 max-w-7xl mx-auto w-full h-full overflow-y-auto">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Autonomous Agents</h1>
          <p className="text-slate-400">Deploy specialized AI agents that execute complex workflows independently.</p>
        </div>
        <button className="px-4 py-2 rounded-lg bg-white text-black font-semibold hover:bg-slate-200 flex items-center gap-2 transition-colors">
          <Plus className="w-4 h-4" /> Create Custom Agent
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {agents.map((agent, idx) => {
          const status = getAgentStatus(agent.name);
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass-panel p-6 rounded-2xl hover:bg-white/10 transition-all cursor-pointer border border-white/5"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${agent.bg}`}>
                <agent.icon className={`w-6 h-6 ${agent.color}`} />
              </div>
              <h3 className="font-semibold text-lg text-white mb-1">{agent.name}</h3>
              <p className="text-sm text-slate-400 mb-4">{agent.role}</p>
              
              {/* Status Badge */}
              {status === "running" && (
                <div className="flex items-center gap-1.5 text-xs text-green-400 mb-3">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  Running
                </div>
              )}
              {status === "deploying" && (
                <div className="flex items-center gap-1.5 text-xs text-purple-400 mb-3">
                  <Loader2 className="w-3 h-3 animate-spin" />
                  Deploying...
                </div>
              )}

              <button 
                onClick={() => status === "running" ? stopAgent(agent.name) : deployAgent(agent.name)}
                disabled={status === "deploying"}
                className={`w-full py-2 rounded-lg text-sm font-medium transition-colors ${
                  status === "running" 
                    ? 'bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20'
                    : status === "deploying"
                    ? 'bg-purple-500/10 border border-purple-500/20 text-purple-400 cursor-wait'
                    : 'bg-white/5 border border-white/10 hover:bg-white/10'
                }`}
              >
                {status === "running" ? "Stop Agent" : status === "deploying" ? "Deploying..." : "Deploy Agent"}
              </button>
            </motion.div>
          );
        })}
      </div>

      <div className="glass-panel p-8 rounded-3xl border border-white/5 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -z-10" />
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Bot className="w-6 h-6 text-purple-400" /> Live Agent Activity
        </h3>
        <div className="space-y-4">
          {Object.entries(agentStates).filter(([_, s]) => s === "running").length === 0 ? (
            <div className="text-sm text-slate-500 py-4 text-center">No agents currently running. Deploy an agent above to see live activity.</div>
          ) : (
            Object.entries(agentStates).filter(([_, s]) => s === "running").map(([name]) => (
              <div key={name} className="p-4 rounded-xl bg-white/5 border border-white/5 flex justify-between items-center">
                <div>
                  <p className="font-medium">{name}</p>
                  <p className="text-xs text-slate-400">Processing tasks autonomously...</p>
                </div>
                <div className="text-xs font-mono text-green-400 bg-green-500/10 px-3 py-1 rounded-full border border-green-500/20 flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" /> Running
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
