"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { FileText, Upload, CheckCircle, Briefcase, FileUp, Sparkles, TrendingUp } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ResumeUpload() {
  const [jdText, setJdText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !jdText) {
      alert("Please provide both a Resume file and a Job Description.");
      return;
    }
    
    if (!file.name.endsWith(".txt") && !file.name.endsWith(".pdf")) {
        alert("Please upload a .txt or .pdf file.");
        return;
    }
    
    setLoading(true);
    setResult(null);
    
    try {
      let text = "";
      let pdfBase64 = "";
      
      if (file.name.endsWith(".pdf")) {
          // Read PDF as base64 and send to Python backend for parsing
          const arrayBuffer = await file.arrayBuffer();
          const bytes = new Uint8Array(arrayBuffer);
          let binary = "";
          for (let i = 0; i < bytes.byteLength; i++) {
              binary += String.fromCharCode(bytes[i]);
          }
          pdfBase64 = btoa(binary);
      } else {
          text = await file.text();
      }
      
      const res = await fetch("http://127.0.0.1:8010/api/analyze_resume_file", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jd_text: jdText, resume_text: text, filename: file.name, pdf_base64: pdfBase64 }),
      });
      
      if (res.ok) {
        const data = await res.json();
        setResult(data);
      } else {
        const err = await res.json();
        alert(err.detail || "Failed to analyze resume");
      }
    } catch (err: any) {
      console.error(err);
      alert("Error: " + (err.message || "Failed to connect to ML Engine"));
    }
    setLoading(false);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white flex items-center">
          <FileText className="w-8 h-8 text-primary mr-3" />
          Direct Resume Analysis
        </h1>
        <p className="text-gray-400 mt-2">Upload a candidate's resume (PDF or TXT) and compare it instantly against a Target Job Description.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-8"
        >
          <form onSubmit={handleUpload} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300 flex items-center">
                <Briefcase className="w-4 h-4 mr-2" /> Target Job Description
              </label>
              <textarea 
                required
                value={jdText}
                onChange={e => setJdText(e.target.value)}
                placeholder="Paste the Job Description here..."
                className="w-full h-40 bg-black/40 border border-gray-700 rounded-lg p-4 text-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300 flex items-center">
                <FileUp className="w-4 h-4 mr-2" /> Resume Upload
              </label>
              
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="w-full h-32 border-2 border-dashed border-gray-600 hover:border-primary rounded-xl flex flex-col items-center justify-center cursor-pointer transition-colors bg-black/20 hover:bg-primary/5"
              >
                {file ? (
                  <div className="flex flex-col items-center">
                    <CheckCircle className="w-8 h-8 text-green-500 mb-2" />
                    <span className="text-gray-200 font-medium">{file.name}</span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center text-gray-400">
                    <Upload className="w-8 h-8 mb-2" />
                    <span>Click to upload PDF or TXT</span>
                  </div>
                )}
                <input 
                  type="file" 
                  accept=".txt,.pdf"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  className="hidden" 
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading || !file || !jdText}
              className="w-full py-4 bg-primary hover:bg-blue-600 text-white rounded-xl font-bold transition-all flex items-center justify-center disabled:opacity-50"
            >
              {loading ? (
                <div className="flex items-center">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                  Analyzing with AI...
                </div>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 mr-2" />
                  Run Instant Analysis
                </>
              )}
            </button>
          </form>
        </motion.div>

        {/* Results Panel */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-8 flex flex-col"
        >
          {result ? (
             <div className="space-y-6 h-full flex flex-col justify-center">
               <div className="text-center">
                 <div className="inline-flex items-center justify-center w-32 h-32 rounded-full border-8 border-primary/30 relative">
                   <div className="absolute inset-0 rounded-full border-8 border-primary border-t-transparent animate-spin-slow"></div>
                   <span className="text-4xl font-bold text-white">{result.overall_score}%</span>
                 </div>
                 <h2 className="text-2xl font-bold text-white mt-4 flex items-center justify-center">
                   <TrendingUp className="w-6 h-6 mr-2 text-primary" /> Match Score
                 </h2>
                 <p className="text-primary font-medium mt-1">{result.recommendation}</p>
               </div>

               <div className="grid grid-cols-2 gap-4">
                 <div className="bg-black/30 p-4 rounded-xl border border-gray-800">
                   <p className="text-sm text-gray-400">Technical Fit</p>
                   <p className="text-xl font-bold text-white">{result.technical_score}%</p>
                 </div>
                 <div className="bg-black/30 p-4 rounded-xl border border-gray-800">
                   <p className="text-sm text-gray-400">Experience Fit</p>
                   <p className="text-xl font-bold text-white">{result.experience_score}%</p>
                 </div>
               </div>

               <div className="bg-green-500/10 border border-green-500/20 p-4 rounded-xl">
                 <h4 className="text-green-400 font-bold mb-2 flex items-center">
                   <CheckCircle className="w-4 h-4 mr-2" /> Key Strengths
                 </h4>
                 <ul className="list-disc list-inside text-sm text-gray-300">
                   {result.strengths.map((s: string, i: number) => <li key={i}>{s}</li>)}
                 </ul>
               </div>

               <div className="flex flex-wrap gap-2 mt-2">
                 {result.extracted_skills.map((skill: string) => (
                   <span key={skill} className="px-3 py-1 bg-white/10 rounded-full text-xs font-medium text-white">
                     {skill}
                   </span>
                 ))}
               </div>
             </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center text-gray-500 space-y-4">
              <BrainCircuit className="w-16 h-16 opacity-20" />
              <p>Upload a resume and job description to see instant AI analysis here.</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

// Minimal placeholder component since lucide-react BrainCircuit might not be exported in older versions
const BrainCircuit = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 4.5a2.5 2.5 0 0 0-4.96-.46 2.5 2.5 0 0 0-1.98 3 2.5 2.5 0 0 0-1.32 4.24 3 3 0 0 0 .34 5.58 2.5 2.5 0 0 0 2.96 3.08 2.5 2.5 0 0 0 4.91.05L12 20V4.5Z"/>
    <path d="M16 8V5c0-1.1.9-2 2-2"/>
    <path d="M12 13h4"/>
    <path d="M12 17h6"/>
    <path d="M19 13v4"/>
    <path d="M22 17h-3"/>
    <path d="M22 9h-4"/>
  </svg>
);
