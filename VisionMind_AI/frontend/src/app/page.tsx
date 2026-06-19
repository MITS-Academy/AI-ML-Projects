"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Play, ScanEye, Network, BrainCircuit, Activity, BarChart, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import dynamic from 'next/dynamic';

const VisionWrapper = dynamic(() => import('@/components/VisionWrapper'), { ssr: false });

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden relative">
      
      {/* 3D Background */}
      <VisionWrapper />

      {/* Navbar */}
      <nav className="relative z-20 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto border-b border-white/5 bg-slate-900/20 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center shadow-[0_0_20px_rgba(20,184,166,0.4)]">
            <ScanEye className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-extrabold tracking-tight text-white">VisionMind <span className="text-gradient-ai">AI</span></span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
          <a href="#features" className="hover:text-white transition-colors">Platform</a>
          <a href="#models" className="hover:text-white transition-colors">Vision Models</a>
          <a href="#analytics" className="hover:text-white transition-colors">Analytics</a>
        </div>
        <Link href="/dashboard" className="px-6 py-2.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-slate-200 transition-all shadow-[0_0_15px_rgba(255,255,255,0.2)]">
          Launch Console
        </Link>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 w-full min-h-[90vh] flex flex-col items-center justify-center text-center px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1, ease: "easeOut" }} 
          className="max-w-5xl mx-auto flex flex-col items-center mt-[-80px]"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full vision-panel border border-teal-500/30 text-teal-300 text-sm font-medium mb-10 shadow-[0_0_20px_rgba(20,184,166,0.2)]">
            <ScanEye className="w-4 h-4 text-teal-400" /> Next-Generation Visual Intelligence
          </div>
          
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[1.1] mb-10 drop-shadow-2xl">
            AI That Understands<br />
            <span className="text-gradient-ai inline-block mt-2">Visual Content</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-300 mb-14 max-w-3xl mx-auto leading-relaxed font-light drop-shadow-md">
            Classify, analyze, search, and understand imagery using enterprise-grade computer vision, deep learning, and explainable AI pipelines.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-6 justify-center">
            <Link href="/dashboard/classify" className="px-8 py-4 rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-slate-900 font-bold flex items-center gap-2 transition-all shadow-[0_0_30px_rgba(16,185,129,0.3)] w-full sm:w-auto justify-center text-lg hover:scale-105">
              Try Live Classification <ChevronRight className="w-5 h-5" />
            </Link>
            <button className="px-8 py-4 rounded-full vision-panel hover:bg-white/10 text-white font-semibold flex items-center gap-2 transition-all w-full sm:w-auto text-lg hover:scale-105 border-white/20">
              <Play className="w-5 h-5" fill="currentColor" /> Watch Pipeline Demo
            </button>
          </div>
        </motion.div>
      </main>

      {/* Features Section */}
      <section id="features" className="relative z-10 border-t border-white/5 bg-slate-900/80 backdrop-blur-xl py-40">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Enterprise Computer Vision</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">Deploy powerful CNN architectures to drive automated visual analysis.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: ScanEye, title: "Image Classification", desc: "Upload and instantly classify images using ResNet, EfficientNet, and custom CNNs." },
              { icon: Activity, title: "Real-Time Inference", desc: "Connect webcams and edge devices for live, sub-millisecond prediction scoring." },
              { icon: BrainCircuit, title: "Explainable AI (XAI)", desc: "Generate activation maps and heatmaps to understand exactly *why* the AI chose a label." },
              { icon: BarChart, title: "Model Monitoring", desc: "Track loss, accuracy, F1 scores, and confusion matrices during training cycles." }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="vision-card p-10 rounded-3xl relative overflow-hidden group hover:-translate-y-2 transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-500/20 to-emerald-500/20 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300 border border-teal-500/30">
                  <feature.icon className="w-8 h-8 text-teal-400" />
                </div>
                <h3 className="text-2xl font-semibold mb-4 text-white tracking-tight">{feature.title}</h3>
                <p className="text-slate-400 font-light leading-relaxed">{feature.desc}</p>
                <div className="absolute top-0 right-0 w-40 h-40 bg-teal-500/10 rounded-full blur-3xl -mr-20 -mt-20 group-hover:bg-teal-500/20 transition-colors duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
