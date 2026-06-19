"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { HeartPulse, Activity, FileText, ArrowRight, ShieldCheck, Zap, Droplet, Brain } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background overflow-hidden selection:bg-primary/30 relative">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[800px] h-[800px] rounded-full bg-primary/10 blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-secondary/10 blur-[100px] mix-blend-screen" />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/20 rounded-xl neon-glow-primary">
            <HeartPulse className="w-6 h-6 text-primary" />
          </div>
          <span className="text-2xl font-bold text-white tracking-tight">HealthMind<span className="text-primary">AI</span></span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
          <Link href="#features" className="hover:text-white transition-colors">Features</Link>
          <Link href="#how-it-works" className="hover:text-white transition-colors">How it Works</Link>
          <Link href="#security" className="hover:text-white transition-colors">Security</Link>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-bold text-white hover:text-primary transition-colors">Sign In</Link>
          <Link href="/dashboard" className="px-5 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-full text-sm font-bold transition-all shadow-[0_0_20px_rgba(20,184,166,0.3)] hover:scale-105">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center justify-center pt-20 pb-32 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-primary text-sm font-bold mb-8 backdrop-blur-md">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
            </span>
            Health Intelligence 2.0 is Live
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black text-white tracking-tight leading-[1.1] mb-6">
            Understand Your <br />
            <span className="text-gradient">Health With AI.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto font-medium leading-relaxed">
            Analyze medical reports, track health trends, detect abnormalities, and receive AI-powered health insights in seconds.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/dashboard" className="px-8 py-4 text-lg font-bold bg-white text-black rounded-full transition-all shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:scale-105 flex items-center gap-2">
              <FileText className="w-5 h-5" /> Upload Report
            </Link>
            <Link href="/dashboard" className="px-8 py-4 text-lg font-bold text-white bg-white/5 border border-white/10 hover:bg-white/10 rounded-full transition-all flex items-center gap-2 backdrop-blur-md">
              View Demo <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>

        {/* Floating 3D Cards Simulation (Health Intelligence Hub) */}
        <div className="mt-24 relative w-full max-w-5xl mx-auto h-[450px]">
          <motion.div 
            animate={{ y: [-15, 15, -15], rotateZ: [-1, 1, -1] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-10 left-[5%] md:left-[15%] z-20"
          >
            <div className="glass-card p-6 w-80 border-white/10 shadow-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-primary/20 text-primary"><Activity className="w-5 h-5" /></div>
                <h3 className="font-bold text-white">Metabolic Health</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-400">Fasting Sugar</span>
                    <span className="text-white font-mono">92 mg/dL</span>
                  </div>
                  <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-primary h-full w-[45%]" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-400">HbA1c</span>
                    <span className="text-white font-mono">5.2%</span>
                  </div>
                  <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-primary h-full w-[35%]" />
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center text-xs">
                <span className="text-gray-500">Processing...</span>
                <span className="text-primary font-bold">Normal Range</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [15, -15, 15], rotateZ: [2, -2, 2] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute top-0 right-[5%] md:right-[15%] z-30"
          >
            <div className="glass-card p-6 w-80 border-accent/20 shadow-[0_0_50px_rgba(244,63,94,0.1)] relative overflow-hidden group backdrop-blur-xl bg-background/80">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent to-orange-400" />
              <div className="flex gap-4">
                <div className="p-3 rounded-full bg-accent/20 text-accent h-fit mt-1">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg">AI Insight Generated</h3>
                  <p className="text-sm text-gray-400 mt-2 leading-relaxed">
                    Cholesterol levels have improved by <span className="text-primary font-bold">12%</span> over the last three reports. LDL remains slightly elevated.
                  </p>
                  <button className="mt-4 px-4 py-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-lg transition-colors">
                    Read Full Summary
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [-10, 10, -10], rotateX: [5, -5, 5] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute bottom-0 left-[20%] md:left-[35%] z-10"
          >
            <div className="glass-card p-6 w-96 border-secondary/20 shadow-[0_0_50px_rgba(14,165,233,0.1)] backdrop-blur-xl bg-background/80">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-secondary" />
                  <span className="font-bold text-white">Overall Health Score</span>
                </div>
                <span className="text-xs font-bold text-secondary px-2 py-1 bg-secondary/10 rounded-full">+4 pts</span>
              </div>
              <div className="flex items-end gap-4">
                <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">
                  82
                </div>
                <div className="pb-2 text-sm text-gray-400">/ 100 <br/> Excellent</div>
              </div>
              <div className="mt-4 flex gap-2">
                <div className="flex-1 h-2 bg-gradient-to-r from-accent via-amber-400 to-primary rounded-full relative">
                  <div className="absolute top-1/2 -translate-y-1/2 right-[18%] w-4 h-4 bg-white rounded-full shadow-lg border-2 border-primary" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
