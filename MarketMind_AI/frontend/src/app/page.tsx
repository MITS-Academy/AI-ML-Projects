"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { TrendingUp, BarChart2, Activity, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import FinancialGlobe from '@/components/FinancialGlobe';

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-finance-dark text-white overflow-hidden selection:bg-finance-highlight/30">
      
      {/* Dynamic Background Gradients */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-finance-accent/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-finance-highlight/10 rounded-full blur-[150px]" />
      </div>

      <nav className="relative z-50 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-8 h-8 text-finance-highlight" />
          <span className="text-xl font-bold tracking-tight">MarketMind <span className="text-finance-highlight">AI</span></span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-finance-muted">
          <Link href="#features" className="hover:text-white transition-colors">Features</Link>
          <Link href="#forecasting" className="hover:text-white transition-colors">Forecasting</Link>
          <Link href="#intelligence" className="hover:text-white transition-colors">Intelligence</Link>
        </div>
        <Link href="/dashboard">
          <button className="px-6 py-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-finance-highlight/50 transition-all font-semibold text-sm flex items-center gap-2">
            Launch Terminal <ArrowRight className="w-4 h-4" />
          </button>
        </Link>
      </nav>

      <section className="relative z-10 flex flex-col lg:flex-row items-center justify-between px-8 pt-20 pb-32 max-w-7xl mx-auto min-h-[85vh]">
        
        {/* Left Content */}
        <div className="lg:w-1/2 space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-finance-highlight/10 border border-finance-highlight/20 text-finance-highlight text-sm font-medium"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-finance-highlight opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-finance-highlight"></span>
            </span>
            Market Intelligence Engine v2.0 Live
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl lg:text-7xl font-bold leading-[1.1] tracking-tight"
          >
            Predict Markets With <span className="text-transparent bg-clip-text bg-gradient-to-r from-finance-accent to-finance-highlight">AI Intelligence</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-finance-muted max-w-xl leading-relaxed"
          >
            Analyze stocks, forecast market trends, identify opportunities, and make smarter investment decisions using advanced machine learning.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <Link href="/dashboard">
              <button className="w-full sm:w-auto px-8 py-4 rounded-xl bg-finance-highlight text-finance-dark font-bold hover:bg-white transition-colors flex items-center justify-center gap-2">
                <BarChart2 className="w-5 h-5" /> View Market Dashboard
              </button>
            </Link>
            <button className="w-full sm:w-auto px-8 py-4 rounded-xl glass-card text-white font-semibold hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
              <Activity className="w-5 h-5" /> Analyze Stock
            </button>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center gap-6 pt-8 border-t border-white/5"
          >
            <div className="flex items-center gap-2 text-sm text-finance-muted">
              <ShieldCheck className="w-4 h-4 text-finance-up" /> Enterprise Grade
            </div>
            <div className="flex items-center gap-2 text-sm text-finance-muted">
              <Zap className="w-4 h-4 text-finance-accent" /> Real-time Forecasting
            </div>
          </motion.div>
        </div>

        {/* Right Content - 3D Globe */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 1 }}
          className="lg:w-1/2 w-full mt-12 lg:mt-0 relative"
        >
          {/* Floating Trading Cards Overlaid on Globe */}
          <div className="absolute top-10 left-0 z-20 glass-card p-4 rounded-xl animate-bounce" style={{ animationDuration: '4s' }}>
            <div className="flex items-center justify-between gap-6 mb-1">
              <span className="font-bold">AAPL</span>
              <span className="text-finance-up text-sm font-medium">+2.4%</span>
            </div>
            <div className="text-2xl font-bold">$189.45</div>
            <div className="text-xs text-finance-muted mt-1">AI Signal: BUY</div>
          </div>
          
          <div className="absolute bottom-20 right-0 z-20 glass-card p-4 rounded-xl animate-bounce" style={{ animationDuration: '5s', animationDelay: '1s' }}>
            <div className="flex items-center justify-between gap-6 mb-1">
              <span className="font-bold">NVDA</span>
              <span className="text-finance-up text-sm font-medium">+5.1%</span>
            </div>
            <div className="text-2xl font-bold">$942.10</div>
            <div className="text-xs text-finance-muted mt-1">AI Signal: STRONG BUY</div>
          </div>

          <FinancialGlobe />
        </motion.div>
      </section>
    </main>
  );
}
