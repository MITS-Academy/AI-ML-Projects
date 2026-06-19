"use client";

import React, { useState } from 'react';
import { Play, FileDown, Cpu, FileText, ArrowDown, CheckCircle2, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const workflowNodes = [
  { id: 1, label: "Ingest Documents", desc: "100 PDFs from Sales Folder", icon: FileDown, color: "blue" },
  { id: 2, label: "GPT-4 Omni Extraction", desc: "Extract key financial metrics", icon: Cpu, color: "purple" },
  { id: 3, label: "Generate Report", desc: "Format as Executive Summary", icon: FileText, color: "green" },
];

export default function WorkflowsPage() {
  const [running, setRunning] = useState(false);
  const [activeNode, setActiveNode] = useState(0);
  const [completed, setCompleted] = useState(false);

  const runWorkflow = () => {
    setRunning(true);
    setCompleted(false);
    setActiveNode(1);

    setTimeout(() => setActiveNode(2), 1500);
    setTimeout(() => setActiveNode(3), 3000);
    setTimeout(() => {
      setActiveNode(0);
      setRunning(false);
      setCompleted(true);
    }, 4500);
  };

  const getNodeState = (nodeId: number) => {
    if (!running && !completed) return "idle";
    if (completed) return "done";
    if (nodeId < activeNode) return "done";
    if (nodeId === activeNode) return "active";
    return "pending";
  };

  return (
    <div className="p-8 max-w-7xl mx-auto w-full h-full flex flex-col">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Workflow Automation</h1>
          <p className="text-slate-400">Visually chain LLMs and tools together to automate complex tasks.</p>
        </div>
        <button 
          onClick={runWorkflow}
          disabled={running}
          className={`px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors ${
            running 
              ? 'bg-purple-500/20 text-purple-300 cursor-wait' 
              : 'bg-purple-600 hover:bg-purple-500 text-white'
          }`}
        >
          {running ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-white" />}
          {running ? "Running..." : "Run Workflow"}
        </button>
      </div>

      {completed && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-sm flex items-center gap-2"
        >
          <CheckCircle2 className="w-5 h-5" /> Workflow completed successfully! Report has been generated.
        </motion.div>
      )}

      <div className="flex-1 glass-panel rounded-3xl border border-white/5 p-8 flex flex-col items-center justify-start relative overflow-hidden">
        <div className="absolute inset-0 bg-[#09090b]/90"></div>

        {workflowNodes.map((node, idx) => {
          const state = getNodeState(node.id);
          const borderColor = state === "active" 
            ? `border-${node.color}-400 shadow-[0_0_20px_rgba(168,85,247,0.3)]`
            : state === "done" 
            ? `border-green-500/30` 
            : `border-${node.color}-500/30`;

          return (
            <React.Fragment key={node.id}>
              <motion.div 
                initial={{ y: -20, opacity: 0 }} 
                animate={{ y: 0, opacity: 1 }} 
                transition={{ delay: idx * 0.15 }}
                className={`w-72 glass-panel border rounded-xl p-4 z-10 text-center relative transition-all duration-300 ${
                  state === "active" ? 'border-purple-400 shadow-[0_0_25px_rgba(168,85,247,0.3)] scale-105' :
                  state === "done" ? 'border-green-500/30' : 'border-white/10'
                }`}
              >
                <div className={`w-10 h-10 mx-auto rounded-lg flex items-center justify-center mb-3 ${
                  state === "done" ? 'bg-green-500/20' : `bg-${node.color}-500/20`
                }`}>
                  {state === "done" ? (
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                  ) : state === "active" ? (
                    <Loader2 className="w-5 h-5 text-purple-400 animate-spin" />
                  ) : (
                    <node.icon className={`w-5 h-5 text-${node.color}-400`} />
                  )}
                </div>
                <span className="font-semibold text-sm">{node.label}</span>
                <p className="text-xs text-slate-400 mt-1">{node.desc}</p>
                
                {state === "active" && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-purple-500 animate-ping" />
                )}
              </motion.div>

              {idx < workflowNodes.length - 1 && (
                <ArrowDown className={`w-6 h-8 my-2 z-10 transition-colors ${
                  getNodeState(workflowNodes[idx + 1].id) === "done" || getNodeState(node.id) === "done"
                    ? 'text-green-500' : 'text-slate-600'
                }`} />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
