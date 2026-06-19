"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Brain, Search, Briefcase, FileText, CheckCircle, XCircle } from "lucide-react";

type MatchResult = {
  candidate: {
    name: string;
    role: string;
    skills: string[];
    experience: number;
    summary: string;
  };
  overall_score: number;
  technical_score: number;
  experience_score: number;
  recommendation: string;
  strengths: string[];
  weaknesses: string[];
};

export default function SemanticMatchCenter() {
  const [jdText, setJdText] = useState("We are looking for a Senior Frontend Developer with deep expertise in React, Next.js, and modern UI architectures like Tailwind and Framer Motion. Experience with WebGL or Three.js is a huge plus.");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<MatchResult[]>([]);

  const runSemanticMatch = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://127.0.0.1:8010/api/match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jd_text: jdText }),
      });
      const data = await res.json();
      setResults(data.matches || []);
    } catch (e) {
      console.error(e);
      alert("Failed to connect to ML matching engine. Ensure backend is running.");
    }
    setLoading(false);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center">
            <Brain className="w-8 h-8 text-primary mr-3" />
            Semantic Matching Engine
          </h1>
          <p className="text-gray-400">Match candidates against job descriptions using vector embeddings instead of keywords.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Job Description Panel */}
        <div className="lg:col-span-1 space-y-4">
          <div className="glass-card p-6">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center">
              <Briefcase className="w-5 h-5 text-purple-400 mr-2" />
              Target Job Description
            </h2>
            <textarea 
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
              className="w-full h-64 bg-black/40 border border-gray-700 rounded-xl p-4 text-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary mb-4"
              placeholder="Paste job description here..."
            />
            <button 
              onClick={runSemanticMatch}
              disabled={loading}
              className="w-full py-3 bg-primary hover:bg-blue-600 text-white rounded-xl font-bold transition-all flex items-center justify-center disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <Search className="w-5 h-5 mr-2" />
                  Run AI Match
                </>
              )}
            </button>
          </div>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-2 space-y-6">
          {results.length === 0 ? (
            <div className="glass-card p-12 flex flex-col items-center justify-center text-center h-full border-dashed border-2 border-gray-700">
              <FileText className="w-16 h-16 text-gray-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-400">No matches run yet</h3>
              <p className="text-gray-500 mt-2 max-w-md">Paste a job description and click Run AI Match to dynamically score all candidates in your database.</p>
            </div>
          ) : (
            results.map((res, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="glass-card p-6 border-l-4"
                style={{ borderLeftColor: res.overall_score > 50 ? "#3b82f6" : res.overall_score > 30 ? "#eab308" : "#ef4444" }}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white">{res.candidate.name}</h3>
                    <p className="text-gray-400">{res.candidate.role} • {res.candidate.experience} yrs exp</p>
                  </div>
                  <div className="text-right">
                    <p className="text-4xl font-bold gradient-text">{res.overall_score}%</p>
                    <p className="text-sm font-medium uppercase tracking-wider text-gray-500 mt-1">Match Score</p>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {res.candidate.skills.map(s => (
                      <span key={s} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-black/30 rounded-lg p-3">
                    <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Technical Fit</p>
                    <div className="w-full bg-gray-800 rounded-full h-2 mb-1">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${res.technical_score}%` }}></div>
                    </div>
                    <p className="text-xs text-right text-gray-300">{res.technical_score}%</p>
                  </div>
                  <div className="bg-black/30 rounded-lg p-3">
                    <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Experience Fit</p>
                    <div className="w-full bg-gray-800 rounded-full h-2 mb-1">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: `${res.experience_score}%` }}></div>
                    </div>
                    <p className="text-xs text-right text-gray-300">{res.experience_score}%</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-800 flex space-x-6">
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-green-400 flex items-center mb-2">
                      <CheckCircle className="w-4 h-4 mr-1" /> Strengths
                    </p>
                    <ul className="text-sm text-gray-400 list-disc list-inside space-y-1">
                      {res.strengths.map((s, idx) => <li key={idx}>{s}</li>)}
                    </ul>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-red-400 flex items-center mb-2">
                      <XCircle className="w-4 h-4 mr-1" /> Considerations
                    </p>
                    <ul className="text-sm text-gray-400 list-disc list-inside space-y-1">
                      {res.weaknesses.map((w, idx) => <li key={idx}>{w}</li>)}
                    </ul>
                  </div>
                </div>

              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
