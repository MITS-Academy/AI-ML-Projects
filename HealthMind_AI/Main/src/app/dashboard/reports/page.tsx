"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, FileText, Search, Filter, MoreVertical, Activity, HeartPulse, FileHeart, ShieldCheck } from "lucide-react";

export default function ReportsPage() {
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
    setTimeout(() => setIsUploading(false), 2500); // Simulate upload and AI parsing
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setIsUploading(true);
      setTimeout(() => setIsUploading(false), 2500); // Simulate upload and AI parsing
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Medical Report Center</h1>
          <p className="text-gray-400 mt-1">Upload blood tests, lipid profiles, and scans for instant AI analysis.</p>
        </div>
      </div>

      {/* Upload Zone */}
      <div 
        className={`w-full relative glass-card p-12 flex flex-col items-center justify-center text-center transition-all duration-300 border-2 border-dashed ${
          dragActive ? "border-primary bg-primary/5" : "border-white/10"
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input 
          type="file" 
          multiple 
          accept=".pdf,.jpg,.png,.docx"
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
              <div className="w-16 h-16 rounded-full border-4 border-white/10 border-t-primary animate-spin mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Analyzing Health Data...</h3>
              <p className="text-gray-400">Extracting biomarkers using Medical OCR and generating insights.</p>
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
                dragActive ? "bg-primary/20 text-primary neon-glow-primary" : "bg-white/5 text-gray-400"
              }`}>
                <Upload className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Drag & Drop Medical Reports</h3>
              <p className="text-gray-400 mb-6 max-w-md">
                Upload your health reports (PDF, JPG, PNG) and HealthMind AI will instantly digitize and analyze them.
              </p>
              <div className="flex gap-4">
                <button className="px-6 py-2 bg-white/5 hover:bg-white/10 text-white rounded-full transition-colors border border-white/10 text-sm font-medium relative z-20 pointer-events-none">
                  Browse Files
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Report List */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">Analyzed Reports</h2>
          <div className="flex gap-4">
            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Search by date, type..." 
                className="bg-black/50 border border-white/10 rounded-lg py-2 pl-9 pr-4 text-sm text-white focus:outline-none focus:border-primary/50 w-64 transition-all"
              />
            </div>
            <button className="px-4 py-2 bg-white/5 border border-white/10 text-white rounded-lg flex items-center gap-2 text-sm hover:bg-white/10 transition-colors">
              <Filter className="w-4 h-4" /> Filter
            </button>
          </div>
        </div>

        <div className="glass-card overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 bg-white/5">
                <th className="p-4 text-sm font-medium text-gray-400">Report Name</th>
                <th className="p-4 text-sm font-medium text-gray-400">Category</th>
                <th className="p-4 text-sm font-medium text-gray-400">Key Finding</th>
                <th className="p-4 text-sm font-medium text-gray-400">Status</th>
                <th className="p-4 text-sm font-medium text-gray-400">Date</th>
                <th className="p-4"></th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "Annual_Blood_Test_2026.pdf", type: "Blood Test", finding: "Hemoglobin slightly low", status: "Analyzed", date: "Oct 12, 2026", color: "text-amber-400" },
                { name: "Lipid_Profile_Q3.jpg", type: "Lipid Profile", finding: "High LDL Cholesterol", status: "Action Needed", date: "Sep 04, 2026", color: "text-red-400" },
                { name: "Cardiology_ECG.pdf", type: "Cardiology", finding: "Normal sinus rhythm", status: "Analyzed", date: "Jul 22, 2026", color: "text-emerald-400" },
                { name: "Thyroid_Panel.png", type: "Endocrinology", finding: "TSH within normal range", status: "Analyzed", date: "Jan 15, 2026", color: "text-emerald-400" },
              ].map((doc, i) => (
                <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors group cursor-pointer">
                  <td className="p-4 flex items-center gap-3">
                    <div className="p-2 rounded bg-white/5 text-gray-300 group-hover:text-primary transition-colors">
                      {doc.type === "Blood Test" ? <Activity className="w-4 h-4" /> : 
                       doc.type === "Cardiology" ? <HeartPulse className="w-4 h-4" /> :
                       <FileHeart className="w-4 h-4" />}
                    </div>
                    <span className="text-sm font-medium text-white">{doc.name}</span>
                  </td>
                  <td className="p-4 text-sm text-gray-400">{doc.type}</td>
                  <td className="p-4">
                    <span className={`text-sm font-medium ${doc.color}`}>{doc.finding}</span>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold ${
                      doc.status === "Analyzed" ? "text-emerald-400 bg-emerald-500/10" : "text-accent bg-accent/10"
                    }`}>
                      {doc.status === "Analyzed" ? <ShieldCheck className="w-3.5 h-3.5" /> : <Activity className="w-3.5 h-3.5" />}
                      {doc.status}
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
