import React from 'react';
import Link from 'next/link';
import { Brain, Activity, MessageSquare, TrendingUp, ArrowRight } from 'lucide-react';
import EmotionGalaxy3D from '@/components/EmotionGalaxy3D';

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-brand-dark text-white overflow-hidden font-sans">
      {/* Navigation */}
      <nav className="w-full glass-panel px-8 py-4 flex justify-between items-center fixed top-0 z-50">
        <div className="flex items-center gap-2">
          <Brain className="text-brand-accent w-8 h-8" />
          <span className="text-xl font-bold tracking-wider text-glow">SentiMind AI</span>
        </div>
        <div className="flex gap-6">
          <Link href="/dashboard" className="text-sm text-gray-300 hover:text-white transition-colors">Products</Link>
          <Link href="/dashboard" className="text-sm text-gray-300 hover:text-white transition-colors">Solutions</Link>
          <Link href="/dashboard" className="text-sm text-gray-300 hover:text-white transition-colors">Pricing</Link>
        </div>
        <Link href="/dashboard" className="px-6 py-2 bg-brand-accent/10 border border-brand-accent/50 text-brand-accent rounded-full hover:bg-brand-accent/20 transition-all font-medium text-sm flex items-center gap-2">
          Launch Dashboard <ArrowRight className="w-4 h-4" />
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-8 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
        <div className="lg:w-1/2 z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-purple/30 bg-brand-purple/10 text-brand-purple text-xs font-semibold mb-6">
            <Activity className="w-3 h-3" /> v2.0 Enterprise Release
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
            Understand What <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-brand-purple">Customers Truly Feel</span>
          </h1>
          <p className="text-lg text-gray-400 mb-8 max-w-xl leading-relaxed">
            Analyze sentiment, detect nuanced emotions, monitor brand reputation, and generate AI-powered business insights in real-time.
          </p>
          <div className="flex gap-4">
            <Link href="/dashboard" className="px-8 py-4 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)]">
              Analyze Data
            </Link>
            <button className="px-8 py-4 glass-card font-semibold rounded-lg hover:bg-white/10 transition-all border border-white/20">
              Watch Demo
            </button>
          </div>
        </div>

        <div className="lg:w-1/2 w-full relative">
          {/* Floating UI Elements over the 3D canvas */}
          <div className="absolute top-10 -left-10 z-20 glass-card p-4 rounded-xl flex items-center gap-3 animate-pulse">
            <div className="w-2 h-2 rounded-full bg-sentiment-positive" />
            <div>
              <p className="text-xs text-gray-400">Live Sentiment</p>
              <p className="font-bold text-sentiment-positive">92% Positive</p>
            </div>
          </div>
          
          <div className="absolute bottom-10 -right-5 z-20 glass-card p-4 rounded-xl flex items-center gap-3">
             <MessageSquare className="w-5 h-5 text-brand-purple" />
            <div>
              <p className="text-xs text-gray-400">Trending Topic</p>
              <p className="font-bold text-white">Product Quality</p>
            </div>
          </div>

          <EmotionGalaxy3D />
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-8 max-w-7xl mx-auto border-t border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-card p-8 rounded-2xl">
            <TrendingUp className="w-10 h-10 text-brand-accent mb-4" />
            <h3 className="text-xl font-bold mb-2">Trend Detection</h3>
            <p className="text-gray-400 text-sm">Identify viral discussions and market sentiment shifts before they happen.</p>
          </div>
          <div className="glass-card p-8 rounded-2xl">
            <Brain className="w-10 h-10 text-brand-purple mb-4" />
            <h3 className="text-xl font-bold mb-2">Emotion Intelligence</h3>
            <p className="text-gray-400 text-sm">Go beyond basic sentiment. Detect nuanced emotions like frustration and excitement.</p>
          </div>
          <div className="glass-card p-8 rounded-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/20 blur-[50px]" />
            <Activity className="w-10 h-10 text-white mb-4 relative z-10" />
            <h3 className="text-xl font-bold mb-2 relative z-10">Real-Time Monitoring</h3>
            <p className="text-gray-400 text-sm relative z-10">Stream data directly from Twitter, Reddit, and customer support channels.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
