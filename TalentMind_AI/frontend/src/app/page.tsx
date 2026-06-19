"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Users, Search, BarChart3, Bot, Zap, ArrowRight, FileText, BrainCircuit, Shield } from 'lucide-react';
import Link from 'next/link';
import dynamic from 'next/dynamic';

const TalentNetworkWrapper = dynamic(() => import('@/components/TalentNetworkWrapper'), { ssr: false });

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-slate-100 overflow-x-hidden relative font-sans">
      
      {/* 3D Background */}
      <div className="absolute inset-0 z-0 opacity-40 mix-blend-screen pointer-events-none">
        <TalentNetworkWrapper />
      </div>

      {/* Navbar */}
      <nav className="relative z-20 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto border-b border-white/5 bg-black/20 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-teal-500 flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.4)]">
            <BrainCircuit className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-extrabold tracking-tight text-white">TalentMind <span className="text-gradient-neon">AI</span></span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#pipeline" className="hover:text-white transition-colors">Pipeline</a>
          <a href="#analytics" className="hover:text-white transition-colors">Analytics</a>
        </div>
        <Link href="/dashboard" className="px-6 py-2.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-slate-200 transition-all shadow-[0_0_15px_rgba(255,255,255,0.2)]">
          Launch Platform
        </Link>
      </nav>

      {/* Hero */}
      <main className="relative z-10 w-full min-h-[90vh] flex flex-col items-center justify-center text-center px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-5xl mx-auto flex flex-col items-center mt-[-80px]">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-panel border border-indigo-500/30 text-indigo-300 text-sm font-medium mb-10 shadow-[0_0_20px_rgba(99,102,241,0.2)]">
            <Zap className="w-4 h-4 text-indigo-400" /> AI-Powered Talent Intelligence
          </div>
          
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[1.1] mb-10 drop-shadow-2xl">
            Hire Smarter With<br />
            <span className="text-gradient-neon inline-block mt-2">AI Intelligence</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-300 mb-14 max-w-3xl mx-auto leading-relaxed font-light drop-shadow-md">
            Automatically screen resumes, identify top candidates, analyze skills, and accelerate hiring with enterprise-grade AI.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
            <Link href="/dashboard/screening" className="px-8 py-4 rounded-full bg-gradient-to-r from-indigo-600 to-teal-500 hover:from-indigo-500 hover:to-teal-400 text-white font-semibold flex items-center gap-2 transition-all shadow-xl w-full sm:w-auto justify-center text-lg">
              Upload Resumes <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/dashboard" className="px-8 py-4 rounded-full glass-panel hover:bg-white/10 text-white font-semibold transition-all w-full sm:w-auto text-lg">
              View Demo
            </Link>
          </div>
        </motion.div>
      </main>

      {/* Features */}
      <section id="features" className="relative z-10 border-t border-white/10 bg-black/60 backdrop-blur-xl py-40">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold mb-4 tracking-tight">Enterprise Recruitment Intelligence</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">Everything you need to screen, rank, and hire the best talent at lightning speed.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: FileText, title: "AI Resume Parsing", desc: "Upload PDFs and DOCX files. Our NLP engine extracts skills, experience, education, and certifications automatically." },
              { icon: Search, title: "Semantic Matching", desc: "Match candidates against job descriptions using AI-powered semantic similarity scoring." },
              { icon: BarChart3, title: "Candidate Ranking", desc: "Automatically rank applicants as Excellent, Strong, Moderate, or Weak with detailed score breakdowns." },
              { icon: Bot, title: "AI Recruiter Chat", desc: "Ask natural language questions: 'Find Python devs with 3+ years' or 'Compare candidates A and B'." },
              { icon: Users, title: "Team Collaboration", desc: "Share evaluations, add notes, and make hiring decisions collaboratively with role-based access." },
              { icon: Shield, title: "Predictive Analytics", desc: "Predict interview success probability, offer acceptance rates, and candidate retention scores." }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass-panel p-8 rounded-3xl relative overflow-hidden group hover:-translate-y-1 transition-all duration-300 border border-white/5 hover:border-indigo-500/30"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-teal-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-7 h-7 text-indigo-400" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white tracking-tight">{feature.title}</h3>
                <p className="text-slate-400 font-light leading-relaxed">{feature.desc}</p>
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-indigo-500/20 transition-colors duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
