"use client";

import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, Database, ArrowRight, CheckCircle2, X, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function KnowledgeBasePage() {
  const [documents, setDocuments] = useState([
    { name: "Q3_Financial_Report.pdf", status: "Indexed", chunks: 342 },
    { name: "Employee_Handbook_2026.docx", status: "Indexed", chunks: 128 },
    { name: "API_Documentation_v2.md", status: "Indexed", chunks: 89 },
  ]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFiles = async (files: FileList | null) => {
    if (!files) return;
    
    for (const file of Array.from(files)) {
      // Add as "Indexing..."
      const newDoc = { name: file.name, status: "Indexing...", chunks: 0 };
      setDocuments(prev => [newDoc, ...prev]);

      // Call backend to simulate indexing
      try {
        const res = await fetch(`http://localhost:8001/api/documents/upload?filename=${encodeURIComponent(file.name)}`, {
          method: 'POST',
        });
        const data = await res.json();
        
        // Update status to Indexed
        setDocuments(prev => 
          prev.map(d => d.name === file.name ? { ...d, status: "Indexed", chunks: data.document?.chunks || 100 } : d)
        );
      } catch {
        setDocuments(prev => 
          prev.map(d => d.name === file.name ? { ...d, status: "Error" } : d)
        );
      }
    }
  };

  const removeDoc = (name: string) => {
    setDocuments(prev => prev.filter(d => d.name !== name));
  };

  const totalChunks = documents.filter(d => d.status === "Indexed").reduce((sum, d) => sum + d.chunks, 0);

  return (
    <div className="flex h-full w-full">
      
      {/* Left Pane */}
      <div className="w-1/2 p-8 border-r border-white/5 overflow-y-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold mb-2 text-white">Knowledge Base</h1>
          <p className="text-slate-400 text-sm">Upload documents to build your custom RAG intelligence.</p>
        </div>

        {/* Upload Zone */}
        <input type="file" multiple ref={fileInputRef} className="hidden" onChange={e => handleFiles(e.target.files)} />
        <div 
          onClick={() => fileInputRef.current?.click()}
          onDragOver={e => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={e => { e.preventDefault(); setIsDragging(false); handleFiles(e.dataTransfer.files); }}
          className={`border-2 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center text-center cursor-pointer mb-8 transition-all ${
            isDragging ? 'border-purple-500 bg-purple-500/10' : 'border-white/10 hover:bg-white/5'
          }`}
        >
          <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mb-4">
            <UploadCloud className="w-6 h-6 text-purple-400" />
          </div>
          <h3 className="font-semibold text-white mb-1">{isDragging ? "Drop files here..." : "Upload Documents"}</h3>
          <p className="text-xs text-slate-500">Drag and drop PDFs, Word docs, or Text files here.</p>
        </div>

        <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
          Indexed Files ({documents.length})
        </h3>
        <div className="space-y-3">
          <AnimatePresence>
            {documents.map((doc) => (
              <motion.div 
                key={doc.name}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 group"
              >
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-blue-400" />
                  <div>
                    <span className="text-sm font-medium text-slate-200">{doc.name}</span>
                    {doc.chunks > 0 && <span className="text-xs text-slate-500 ml-2">{doc.chunks} chunks</span>}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {doc.status === 'Indexed' ? (
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                  ) : doc.status === 'Error' ? (
                    <X className="w-4 h-4 text-red-400" />
                  ) : (
                    <div className="w-4 h-4 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
                  )}
                  <span className="text-xs text-slate-500">{doc.status}</span>
                  <button 
                    onClick={() => removeDoc(doc.name)} 
                    className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-400 text-slate-600 transition-all"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Right Pane: Stats */}
      <div className="w-1/2 p-8 bg-[#0a0a0c] flex flex-col items-center justify-center relative overflow-hidden">
        
        <div className="text-center z-10 mb-12">
          <h2 className="text-lg font-semibold text-white mb-2">Vector Database Matrix</h2>
          <p className="text-xs text-slate-500">Documents are chunked into 512-token segments and embedded in multi-dimensional space.</p>
        </div>

        {/* Animated stats */}
        <div className="glass-panel p-8 rounded-3xl border border-white/5 w-full max-w-sm text-center">
          <div className="text-5xl font-black text-gradient-neon mb-2">{totalChunks.toLocaleString()}</div>
          <div className="text-sm text-slate-400 mb-6">Total Vector Chunks</div>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="p-3 bg-white/5 rounded-xl">
              <div className="text-xl font-bold text-white">{documents.filter(d => d.status === 'Indexed').length}</div>
              <div className="text-xs text-slate-500">Documents</div>
            </div>
            <div className="p-3 bg-white/5 rounded-xl">
              <div className="text-xl font-bold text-green-400">Ready</div>
              <div className="text-xs text-slate-500">For Chat</div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 flex gap-4 text-xs font-medium text-slate-400">
          <div className="flex items-center gap-2"><Database className="w-4 h-4" /> {totalChunks.toLocaleString()} Chunks</div>
          <div className="flex items-center gap-2"><ArrowRight className="w-4 h-4" /> Ready for Chat</div>
        </div>
      </div>
    </div>
  );
}
