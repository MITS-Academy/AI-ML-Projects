"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, FileText, Search, Filter, MoreVertical, ShieldAlert, CheckCircle, Clock } from "lucide-react";

export default function ContractsPage() {
  const [isUploading, setIsUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    setIsUploading(true);
    setTimeout(() => setIsUploading(false), 2000); // Simulate upload
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setIsUploading(true);
      setTimeout(() => setIsUploading(false), 2000); // Simulate upload
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Contract Center</h1>
          <p className="text-gray-400 mt-1">Upload, manage, and analyze your legal documents.</p>
        </div>
      </div>

      {/* Upload Zone */}
      <div 
        className={`w-full relative glass-card p-12 flex flex-col items-center justify-center text-center transition-all duration-300 border-2 border-dashed ${
          dragActive ? "border-accent bg-accent/5" : "border-white/10"
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input 
          type="file" 
          multiple 
          accept=".pdf,.docx,.txt"
          onChange={handleFileInput}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
        />
        
        <AnimatePresence mode="wait">
          {isUploading ? (
            <motion.div 
              key="uploading"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex flex-col items-center"
            >
              <div className="w-16 h-16 rounded-full border-4 border-white/10 border-t-accent animate-spin mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Analyzing Document...</h3>
              <p className="text-gray-400">Extracting clauses and assessing risk levels via AI.</p>
            </motion.div>
          ) : (
            <motion.div 
              key="idle"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex flex-col items-center"
            >
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-colors ${
                dragActive ? "bg-accent/20 text-accent neon-glow-accent" : "bg-white/5 text-gray-400"
              }`}>
                <Upload className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Drag & Drop Contracts Here</h3>
              <p className="text-gray-400 mb-6 max-w-md">
                Upload your legal agreements (PDF, DOCX, TXT) and ContractMind AI will instantly analyze them for risks and obligations.
              </p>
              <div className="flex gap-4">
                <button className="px-6 py-2 bg-white/5 hover:bg-white/10 text-white rounded-full transition-colors border border-white/10 text-sm font-medium">
                  Browse Files
                </button>
                <button className="px-6 py-2 bg-white/5 hover:bg-white/10 text-white rounded-full transition-colors border border-white/10 text-sm font-medium">
                  Import from Drive
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Contract List */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">Recent Contracts</h2>
          <div className="flex gap-4">
            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Search contracts..." 
                className="bg-black/50 border border-white/10 rounded-lg py-2 pl-9 pr-4 text-sm text-white focus:outline-none focus:border-accent/50 w-64"
              />
            </div>
            <button className="px-4 py-2 bg-white/5 border border-white/10 text-white rounded-lg flex items-center gap-2 text-sm hover:bg-white/10">
              <Filter className="w-4 h-4" /> Filter
            </button>
          </div>
        </div>

        <div className="glass-card overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 bg-white/5">
                <th className="p-4 text-sm font-medium text-gray-400">Document Name</th>
                <th className="p-4 text-sm font-medium text-gray-400">Type</th>
                <th className="p-4 text-sm font-medium text-gray-400">Status</th>
                <th className="p-4 text-sm font-medium text-gray-400">Risk Level</th>
                <th className="p-4 text-sm font-medium text-gray-400">Uploaded</th>
                <th className="p-4"></th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "Acme_Corp_NDA_v2.pdf", type: "NDA", status: "Active", risk: "Low", date: "2 hrs ago", riskColor: "text-emerald-400 bg-emerald-500/10" },
                { name: "Global_Vendor_Agreement.docx", type: "Vendor Agreement", status: "Review", risk: "High", date: "Yesterday", riskColor: "text-red-400 bg-red-500/10" },
                { name: "Employee_Contract_Sarah_Connor.pdf", type: "Employment", status: "Draft", risk: "Medium", date: "3 days ago", riskColor: "text-amber-400 bg-amber-500/10" },
                { name: "AWS_Enterprise_MSA.pdf", type: "Service Agreement", status: "Active", risk: "Low", date: "1 week ago", riskColor: "text-emerald-400 bg-emerald-500/10" },
              ].map((doc, i) => (
                <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors group cursor-pointer">
                  <td className="p-4 flex items-center gap-3">
                    <div className="p-2 rounded bg-white/5 text-gray-300 group-hover:text-accent transition-colors"><FileText className="w-4 h-4" /></div>
                    <span className="text-sm font-medium text-white">{doc.name}</span>
                  </td>
                  <td className="p-4 text-sm text-gray-400">{doc.type}</td>
                  <td className="p-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-300">
                      {doc.status === "Active" ? <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> : <Clock className="w-3.5 h-3.5 text-amber-400" />}
                      {doc.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold ${doc.riskColor}`}>
                      {doc.risk === "High" && <ShieldAlert className="w-3.5 h-3.5" />}
                      {doc.risk}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-gray-500">{doc.date}</td>
                  <td className="p-4 text-right">
                    <button className="text-gray-500 hover:text-white p-1 rounded"><MoreVertical className="w-4 h-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
