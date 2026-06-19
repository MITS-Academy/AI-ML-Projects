"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Shield, FileText, Brain, ArrowRight, Zap, Scale } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-accent/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-secondary/20 rounded-full blur-[120px] pointer-events-none" />

      {/* Navigation */}
      <nav className="glass-nav relative z-10 w-full px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-secondary flex items-center justify-center neon-glow-accent">
            <Scale className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-white tracking-tight">ContractMind AI</span>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/dashboard" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Features</Link>
          <Link href="/dashboard" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Use Cases</Link>
          <Link href="/dashboard" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Pricing</Link>
          <Link href="/dashboard" className="px-5 py-2 text-sm font-bold text-white bg-white/10 hover:bg-white/20 border border-white/10 rounded-full transition-all">
            Sign In
          </Link>
          <Link href="/dashboard" className="px-5 py-2 text-sm font-bold text-white bg-gradient-to-r from-accent to-secondary hover:opacity-90 rounded-full transition-all neon-glow-accent shadow-lg">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-grow flex flex-col items-center justify-center relative z-10 px-4 pt-20 pb-32">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-accent/10 text-accent text-sm font-medium mb-8">
            <Zap className="w-4 h-4" />
            <span>The Future of Legal Intelligence is Here</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-tight mb-6">
            Understand Every Contract <br/> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-secondary">
              Before You Sign.
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            AI-powered contract intelligence that identifies risks, extracts obligations, analyzes clauses, and generates legal insights in seconds.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/dashboard" className="px-8 py-4 text-lg font-bold bg-white text-black rounded-full transition-all shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:scale-105 flex items-center gap-2">
              Analyze Contract <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/dashboard" className="px-8 py-4 text-lg font-bold text-white bg-white/5 border border-white/10 hover:bg-white/10 rounded-full transition-all flex items-center gap-2 backdrop-blur-md">
              View Demo
            </Link>
          </div>
        </motion.div>

        {/* Floating 3D Cards Simulation */}
        <div className="mt-24 relative w-full max-w-5xl mx-auto h-[400px]">
          <motion.div 
            animate={{ y: [-10, 10, -10], rotateZ: [-2, 2, -2] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-10 left-[10%] w-[300px] glass-card p-6 border-accent/20"
          >
            <div className="flex items-center gap-3 mb-4">
              <FileText className="w-6 h-6 text-accent" />
              <h3 className="text-white font-bold">Master Service Agreement</h3>
            </div>
            <div className="space-y-2">
              <div className="h-2 bg-white/10 rounded w-full"></div>
              <div className="h-2 bg-white/10 rounded w-5/6"></div>
              <div className="h-2 bg-white/10 rounded w-4/6"></div>
            </div>
            <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center">
              <span className="text-xs text-gray-400">Processing...</span>
              <span className="text-xs font-bold text-accent">98% Match</span>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [10, -10, 10], rotateZ: [1, -1, 1] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute top-0 right-[15%] w-[280px] glass-card p-6 border-red-500/20 backdrop-blur-xl z-20"
          >
            <div className="flex items-center gap-3 mb-2">
              <Shield className="w-6 h-6 text-red-400" />
              <h3 className="text-white font-bold">High Risk Detected</h3>
            </div>
            <p className="text-sm text-gray-400 mb-4">Uncapped liability clause found in Section 4.2.</p>
            <div className="text-xs font-bold text-red-400 bg-red-500/10 px-3 py-1.5 rounded-md inline-block">
              Action Required
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [-5, 5, -5], rotateZ: [-1, 1, -1] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute bottom-0 left-[35%] w-[320px] glass-card p-6 border-secondary/20 z-10"
          >
            <div className="flex items-center gap-3 mb-4">
              <Brain className="w-6 h-6 text-secondary" />
              <h3 className="text-white font-bold">AI Executive Summary</h3>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed">
              This is a 24-month employment agreement with a 60-day notice period, confidentiality obligations, and post-employment non-compete restrictions.
            </p>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
