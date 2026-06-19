"use client";

import React, { useState, useRef, useEffect } from 'react';
import { UploadCloud, FileText, CheckCircle2, AlertCircle, Loader2, Cpu, ArrowRight, Briefcase } from 'lucide-react';

export default function ResumeScreeningPage() {
  const [resumes, setResumes] = useState<any[]>([]);
  const [jobs, setJobs] = useState<any[]>([]);
  const [selectedJobId, setSelectedJobId] = useState("");
  const [customJD, setCustomJD] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch('http://localhost:8001/api/resumes')
      .then(res => res.json())
      .then(data => setResumes(data.resumes))
      .catch(console.error);
      
    fetch('http://localhost:8001/api/jobs')
      .then(res => res.json())
      .then(data => setJobs(data.jobs))
      .catch(console.error);
  }, []);

  const hasContext = selectedJobId !== "" || customJD.trim().length > 10;

  const handleFiles = async (files: FileList | null) => {
    if (!hasContext) {
      alert("Please select a Job Role or enter a Job Description first.");
      return;
    }
    if (!files) return;
    
    for (const file of Array.from(files)) {
      const tempId = Math.random().toString();
      setResumes(prev => [{ id: tempId, filename: file.name, status: "Parsing...", name: "Extracting...", skills_extracted: 0, match_score: 0 }, ...prev]);

      try {
        const query = new URLSearchParams({
          filename: file.name,
          ...(selectedJobId && { job_id: selectedJobId }),
          ...(customJD && { job_description: customJD })
        });
        
        const res = await fetch(`http://localhost:8001/api/resumes/upload?${query}`, { method: 'POST' });
        const data = await res.json();
        
        setResumes(prev => prev.map(r => r.id === tempId ? data.resume : r));
      } catch {
        setResumes(prev => prev.map(r => r.id === tempId ? { ...r, status: "Error" } : r));
      }
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="p-8 max-w-7xl mx-auto h-full flex flex-col">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Resume Screening Engine</h1>
        <p className="text-slate-400">Select a job context first, then upload resumes to rank them against the role requirements.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 flex-1 min-h-0">
        
        {/* Left Column: Context & Upload */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          
          {/* Job Context Panel */}
          <div className="glass-panel p-6 rounded-3xl border border-indigo-500/30 bg-gradient-to-br from-indigo-500/5 to-transparent">
            <h3 className="font-bold text-white mb-4 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-indigo-400" /> 1. Select Job Context
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wider">Active Job Roles</label>
                <select 
                  value={selectedJobId}
                  onChange={e => setSelectedJobId(e.target.value)}
                  className="w-full bg-[#18181b] border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500/50 transition-colors text-slate-200"
                >
                  <option value="">-- Select a predefined role --</option>
                  {jobs.map(job => (
                    <option key={job.id} value={job.id}>{job.title} ({job.department})</option>
                  ))}
                </select>
              </div>
              
              <div className="text-center text-xs font-semibold text-slate-500">— OR —</div>
              
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wider">Custom Job Description</label>
                <textarea 
                  value={customJD}
                  onChange={e => setCustomJD(e.target.value)}
                  placeholder="Paste a custom JD here to rank against..."
                  className="w-full bg-[#18181b] border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500/50 transition-colors text-slate-200 h-28 resize-none placeholder:text-slate-600"
                />
              </div>
            </div>
          </div>

          {/* Upload Zone */}
          <input type="file" multiple accept=".pdf,.docx,.doc,.txt" ref={fileInputRef} className="hidden" onChange={e => handleFiles(e.target.files)} />
          <div 
            onClick={() => hasContext ? fileInputRef.current?.click() : null}
            onDragOver={e => { e.preventDefault(); if (hasContext) setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={e => { e.preventDefault(); setIsDragging(false); handleFiles(e.dataTransfer.files); }}
            className={`flex-1 border-2 border-dashed rounded-3xl p-8 flex flex-col items-center justify-center text-center transition-all ${
              !hasContext ? 'border-white/5 opacity-50 cursor-not-allowed bg-black/20' :
              isDragging ? 'border-indigo-500 bg-indigo-500/10 shadow-[0_0_30px_rgba(99,102,241,0.2)] cursor-pointer' : 'border-white/10 hover:border-indigo-500/50 hover:bg-white/5 cursor-pointer'
            }`}
          >
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-colors ${!hasContext ? 'bg-slate-800/50' : isDragging ? 'bg-indigo-500/20' : 'bg-slate-800'}`}>
              <UploadCloud className={`w-8 h-8 ${!hasContext ? 'text-slate-600' : isDragging ? 'text-indigo-400' : 'text-slate-400'}`} />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">2. {isDragging ? "Drop Resumes Here" : "Upload Resumes"}</h3>
            <p className="text-xs text-slate-400 mb-4 max-w-[220px]">
              {!hasContext ? "Please define job context above before uploading files." : "Drag and drop PDF or DOCX files here."}
            </p>
            {hasContext && (
              <div className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-slate-300 pointer-events-none">
                Supports Bulk Upload
              </div>
            )}
          </div>

        </div>

        {/* Uploaded Files List */}
        <div className="lg:col-span-2 glass-panel p-8 rounded-3xl border border-white/5 flex flex-col h-[700px]">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">Parsed Candidates ({resumes.length})</h2>
            <button className="text-sm text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-1">
              Add to Talent Pool <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto pr-2 space-y-4">
            {resumes.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-500">
                <FileText className="w-12 h-12 mb-4 opacity-50" />
                <p>No resumes uploaded yet.</p>
              </div>
            ) : (
              resumes.map((resume, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-[#09090b] border border-white/5 hover:border-white/10 transition-colors flex items-center justify-between group">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                      resume.status === 'Parsed' ? 'bg-green-500/10' : 
                      resume.status === 'Error' ? 'bg-red-500/10' : 'bg-indigo-500/10'
                    }`}>
                      {resume.status === 'Parsed' ? <FileText className="w-6 h-6 text-green-400" /> : 
                       resume.status === 'Error' ? <AlertCircle className="w-6 h-6 text-red-400" /> : 
                       <Loader2 className="w-6 h-6 text-indigo-400 animate-spin" />}
                    </div>
                    <div>
                      <div className="font-semibold text-white mb-1 group-hover:text-indigo-300 transition-colors">{resume.filename}</div>
                      <div className="text-xs text-slate-400 flex items-center gap-2">
                        {resume.status === 'Parsed' ? (
                          <><span>Candidate: {resume.name}</span> • <span className="text-indigo-400">{resume.job_context === 'Applied' ? 'Context Matched' : ''}</span></>
                        ) : (
                          <span className="text-indigo-400">{resume.status}</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {resume.status === 'Parsed' && (
                    <div className="text-right">
                      <div className="text-sm font-bold text-white">{resume.match_score}%</div>
                      <div className="text-[10px] text-slate-500 uppercase tracking-wider">Match</div>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
