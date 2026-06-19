"use client";

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, File, BrainCircuit, CheckCircle, Database } from 'lucide-react';
import Link from 'next/link';

export default function DataIngestionPage() {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<'idle' | 'processing' | 'success'>('idle');
  const [result, setResult] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const processUpload = async () => {
    if (!file) return;
    setStatus('processing');
    
    // Simulate File Upload to FastAPI Backend
    const formData = new FormData();
    formData.append('file', file);
    
    try {
      const res = await fetch('http://localhost:8001/api/upload-data', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      setResult(data);
      setStatus('success');
    } catch (e) {
      console.error(e);
      setStatus('idle');
      alert("Upload failed. Ensure backend is running.");
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto min-h-[80vh] flex flex-col justify-center">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-white tracking-tight mb-4">Data Ingestion & Consolidation</h1>
        <p className="text-slate-400 max-w-xl mx-auto">
          Upload raw behavioral data, user histories, or product catalogs. Our AI Engine will securely ingest, embed, and consolidate it into the recommendation vector space.
        </p>
      </div>

      <div className="relative glass-panel rounded-3xl p-10 overflow-hidden min-h-[400px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          
          {/* STATE 1: IDLE / UPLOAD */}
          {status === 'idle' && (
            <motion.div 
              key="idle"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="w-full flex flex-col items-center text-center"
            >
              <input type="file" className="hidden" ref={fileInputRef} onChange={handleFileChange} />
              
              {!file ? (
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full border-2 border-dashed border-white/20 rounded-2xl p-16 cursor-pointer hover:border-purple-500/50 hover:bg-purple-500/5 transition-all group"
                >
                  <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-6 group-hover:bg-purple-500/20 transition-all group-hover:scale-110">
                    <UploadCloud className="w-10 h-10 text-slate-400 group-hover:text-purple-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Drag & Drop Data Files</h3>
                  <p className="text-slate-400 text-sm">Supports CSV, JSON, or TXT for behavioral logs.</p>
                </div>
              ) : (
                <div className="w-full max-w-md bg-white/5 border border-white/10 rounded-2xl p-8 flex flex-col items-center">
                  <File className="w-16 h-16 text-blue-400 mb-4" />
                  <h3 className="text-lg font-bold text-white mb-2 truncate max-w-[80%]">{file.name}</h3>
                  <p className="text-sm text-slate-400 mb-8">{(file.size / 1024).toFixed(2)} KB</p>
                  
                  <div className="flex gap-4 w-full">
                    <button onClick={() => setFile(null)} className="flex-1 py-3 rounded-xl border border-white/10 text-white hover:bg-white/5 transition-all">
                      Cancel
                    </button>
                    <button onClick={processUpload} className="flex-1 py-3 rounded-xl bg-purple-600 text-white font-bold hover:bg-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all">
                      Start Consolidation
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* STATE 2: PROCESSING (CONCEALMENT/CONSOLIDATION) */}
          {status === 'processing' && (
            <motion.div 
              key="processing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex flex-col items-center text-center relative w-full"
            >
              <div className="relative w-40 h-40 flex items-center justify-center mb-8">
                {/* Animated Rings */}
                <motion.div 
                  animate={{ rotate: 360 }} 
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border-t-2 border-r-2 border-purple-500"
                />
                <motion.div 
                  animate={{ rotate: -360 }} 
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-4 rounded-full border-b-2 border-l-2 border-pink-500"
                />
                <BrainCircuit className="w-12 h-12 text-white animate-pulse" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-2">AI Neural Processing</h3>
              <p className="text-slate-400 animate-pulse">Consolidating data into the recommendation vector space...</p>
            </motion.div>
          )}

          {/* STATE 3: SUCCESS */}
          {status === 'success' && result && (
            <motion.div 
              key="success"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center text-center w-full max-w-lg"
            >
              <div className="w-24 h-24 rounded-full bg-green-500/20 border border-green-500/50 flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(34,197,94,0.3)]">
                <CheckCircle className="w-12 h-12 text-green-400" />
              </div>
              
              <h3 className="text-3xl font-bold text-white mb-2">Consolidation Complete</h3>
              <p className="text-slate-400 mb-8">{result.message}</p>
              
              <div className="w-full bg-black/40 border border-white/10 rounded-xl p-6 mb-8 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Database className="w-6 h-6 text-purple-400" />
                  <div className="text-left">
                    <div className="text-sm font-bold text-white">Records Ingested</div>
                    <div className="text-xs text-slate-400">Added to Vector DB</div>
                  </div>
                </div>
                <div className="text-2xl font-black text-white">{result.records_processed.toLocaleString()}</div>
              </div>

              <div className="flex gap-4 w-full">
                <button onClick={() => { setFile(null); setStatus('idle'); }} className="flex-1 py-3 rounded-xl border border-white/10 text-white hover:bg-white/5 transition-all">
                  Upload More
                </button>
                <Link href="/dashboard/feed" className="flex-1 py-3 rounded-xl bg-purple-600 text-white font-bold hover:bg-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all flex items-center justify-center">
                  View Feed
                </Link>
              </div>
            </motion.div>
          )}
          
        </AnimatePresence>
      </div>
    </div>
  );
}
