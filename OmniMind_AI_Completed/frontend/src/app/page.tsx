"use client";

import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion } from 'framer-motion';
import { BrainCircuit, Search, Database, Bot, Zap, ArrowRight, Layers } from 'lucide-react';
import Link from 'next/link';
import HolographicBrain from '@/components/HolographicBrain';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-slate-100 overflow-hidden relative font-sans">
      
      {/* 3D Background */}
      <div className="absolute inset-0 z-0 opacity-40 mix-blend-screen pointer-events-none">
        <Canvas camera={{ position: [0, 0, 15] }}>
          <ambientLight intensity={0.5} />
          <Suspense fallback={null}>
            <HolographicBrain />
          </Suspense>
        </Canvas>
      </div>

      {/* Navbar */}
      <nav className="relative z-20 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto border-b border-white/5 bg-black/20 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.4)]">
            <BrainCircuit className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-extrabold tracking-tight text-white">OmniMind <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">AI</span></span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#agents" className="hover:text-white transition-colors">Agents</a>
          <a href="#rag" className="hover:text-white transition-colors">RAG Intelligence</a>
        </div>
        <Link href="/dashboard" className="px-6 py-2.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-slate-200 transition-all shadow-[0_0_15px_rgba(255,255,255,0.2)]">
          Launch Workspace
        </Link>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 max-w-7xl mx-auto px-8 pt-32 pb-32 flex flex-col items-center text-center">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-purple-500/30 text-purple-300 text-sm font-medium mb-8">
            <Zap className="w-4 h-4 text-purple-400" /> Enterprise Intelligent Assistant Platform
          </div>
          
          <h1 className="text-6xl lg:text-8xl font-black tracking-tighter leading-[1.05] mb-8">
            Your Intelligent <br />
            <span className="text-gradient-neon">AI Workspace</span>
          </h1>
          
          <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
            Ask questions, analyze multi-documents, generate content, and automate your entire workflow using enterprise-grade multi-agent AI.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
            <Link href="/dashboard" className="px-8 py-4 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold flex items-center gap-2 transition-all glow-effect shadow-xl w-full sm:w-auto justify-center text-lg">
              Start Chatting <ArrowRight className="w-5 h-5" />
            </Link>
            <button className="px-8 py-4 rounded-full glass-panel hover:bg-white/10 text-white font-semibold transition-all w-full sm:w-auto text-lg">
              Watch Demo
            </button>
          </div>
        </motion.div>
      </main>

      {/* Features Grid */}
      <section className="relative z-10 border-t border-white/10 bg-black/60 backdrop-blur-xl py-32">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold mb-4 tracking-tight">The ultimate AI brain for your team</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">Everything you need to process information, reason logically, and generate outputs at lightning speed.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: BrainCircuit, title: "Reasoning Engine", desc: "Multi-step logical deduction combining GPT-4, Claude 3, and local LLMs for unparalleled accuracy." },
              { icon: Database, title: "RAG Knowledge Base", desc: "Upload PDFs, Word docs, and Excel files. Our vector database ensures the AI reads your internal data." },
              { icon: Bot, title: "Autonomous Agents", desc: "Deploy specialized Research, Coding, and Analyst agents that operate independently." },
              { icon: Layers, title: "Split-Pane Workspace", desc: "A Notion-style interface where you can chat and edit generated documents side-by-side." },
              { icon: Search, title: "Hybrid Search", desc: "Combines semantic vector search with keyword matching to find insights across millions of documents instantly." },
              { icon: Zap, title: "Workflow Automation", desc: "Drag-and-drop AI nodes to extract data, format reports, and send emails automatically." }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass-panel p-8 rounded-3xl relative overflow-hidden group hover:-translate-y-1 transition-all duration-300 border border-white/5 hover:border-purple-500/30"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-7 h-7 text-purple-400" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white tracking-tight">{feature.title}</h3>
                <p className="text-slate-400 font-light leading-relaxed">{feature.desc}</p>
                
                {/* Hover Glow */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-purple-500/20 transition-colors duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
