"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Building2, TrendingUp, ShieldCheck, ArrowRight, Activity, Map, Cpu } from 'lucide-react';
import Link from 'next/link';
import SmartCity3D from '@/components/SmartCity3D';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white overflow-hidden relative font-sans">
      
      {/* 3D Background */}
      <div className="absolute inset-0 z-0 opacity-60">
        <SmartCity3D />
      </div>

      {/* Navigation */}
      <nav className="relative z-20 flex justify-between items-center px-10 py-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-primary to-brand-highlight flex items-center justify-center shadow-lg shadow-brand-accent/20">
            <Building2 className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight">EstateMind<span className="text-brand-highlight">AI</span></span>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/dashboard" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Dashboard</Link>
          <Link href="/dashboard/valuation" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Valuation Engine</Link>
          <Link href="/dashboard/analytics" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Market Analytics</Link>
          <Link href="/dashboard" className="px-5 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/10 backdrop-blur-md transition-all text-sm font-medium ml-4">
            Sign In
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 container mx-auto px-10 pt-24 pb-32">
        <div className="max-w-3xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-accent/10 border border-brand-accent/30 text-brand-highlight text-sm font-medium mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-brand-highlight animate-pulse" />
            Next-Generation PropTech Intelligence
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-6xl md:text-7xl font-bold leading-tight tracking-tighter mb-6"
          >
            AI That <span className="text-gradient">Understands</span><br/>Real Estate Markets
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-400 mb-10 max-w-2xl leading-relaxed"
          >
            Predict property prices, discover investment opportunities, and analyze market trends using our advanced machine learning valuation engine.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4"
          >
            <Link href="/dashboard/valuation" className="px-8 py-4 rounded-xl bg-brand-primary hover:bg-brand-accent transition-colors flex items-center gap-2 font-semibold shadow-lg shadow-brand-primary/25">
              Predict Property Value <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/dashboard/analytics" className="px-8 py-4 rounded-xl glass-panel hover:bg-white/5 transition-colors font-semibold flex items-center gap-2">
              <Activity className="w-5 h-5" /> Explore Market Trends
            </Link>
          </motion.div>
        </div>

        {/* Floating Feature Cards */}
        <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="glass-card p-6 rounded-2xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/20 blur-3xl rounded-full -mr-16 -mt-16 transition-opacity group-hover:opacity-100 opacity-0" />
            <Cpu className="w-8 h-8 text-brand-highlight mb-4" />
            <h3 className="text-xl font-semibold mb-2">ML Valuation Pipeline</h3>
            <p className="text-gray-400 text-sm leading-relaxed">Advanced regression models instantly evaluate properties based on location, area, amenities, and market conditions.</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="glass-card p-6 rounded-2xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-valuation-high/20 blur-3xl rounded-full -mr-16 -mt-16 transition-opacity group-hover:opacity-100 opacity-0" />
            <TrendingUp className="w-8 h-8 text-valuation-high mb-4" />
            <h3 className="text-xl font-semibold mb-2">Investment Intelligence</h3>
            <p className="text-gray-400 text-sm leading-relaxed">Calculate projected ROI, risk levels, and future price forecasting using predictive analytics and historical data.</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="glass-card p-6 rounded-2xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/20 blur-3xl rounded-full -mr-16 -mt-16 transition-opacity group-hover:opacity-100 opacity-0" />
            <Map className="w-8 h-8 text-purple-400 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Smart Neighborhoods</h3>
            <p className="text-gray-400 text-sm leading-relaxed">Visualize heat maps of demand, price growth, and quality scores based on nearby schools, transport, and hospitals.</p>
          </motion.div>
        </div>
      </main>

    </div>
  );
}
