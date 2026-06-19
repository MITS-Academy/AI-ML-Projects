"use client";

import React, { useState } from 'react';
import { Bot, Sparkles, TrendingUp, AlertTriangle, Briefcase, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AIInsightsPage() {
  const [analyzing, setAnalyzing] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [chatLog, setChatLog] = useState([
    { role: 'ai', content: 'Hello! I am EstateMind AI. Ask me about ROI, market trends, or property valuations.' }
  ]);

  const handleChatSubmit = async () => {
    if (!prompt.trim()) return;
    
    const userMessage = { role: 'user', content: prompt };
    setChatLog(prev => [...prev, userMessage]);
    setPrompt("");
    setIsTyping(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage.content })
      });
      const data = await res.json();
      
      setTimeout(() => {
        setChatLog(prev => [...prev, { role: 'ai', content: data.reply || "I encountered an error." }]);
        setIsTyping(false);
      }, 800); // Fake delay for realism
    } catch (err) {
      setIsTyping(false);
      setChatLog(prev => [...prev, { role: 'ai', content: "Failed to connect to AI server." }]);
    }
  };
  const mockInsights = [
    {
      title: "High Yield Opportunity Detected",
      description: "Commercial properties in Andheri East are showing a 15% undervaluation compared to historical trends. Estimated 3-year ROI: +42%.",
      type: "opportunity",
      icon: TrendingUp,
      color: "text-valuation-high"
    },
    {
      title: "Market Correction Warning",
      description: "Luxury segment (> 10 Cr) in South Mumbai is experiencing increased time-on-market (avg 120 days). Consider delaying premium liquidations.",
      type: "risk",
      icon: AlertTriangle,
      color: "text-valuation-low"
    },
    {
      title: "Emerging Neighborhood",
      description: "Navi Mumbai sector 15 infrastructure projects (Metro Line 3) are 80% complete. Predictive models suggest a 22% price surge within 18 months.",
      type: "growth",
      icon: Sparkles,
      color: "text-brand-highlight"
    }
  ];

  return (
    <div className="p-8 pb-24">
      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Bot className="w-8 h-8 text-brand-primary" />
          AI Investment Intelligence
        </h1>
        <p className="text-gray-400 mt-2">Machine-learning generated insights tailored to your portfolio and market trends.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Generative AI Prompt Area */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-white/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/10 blur-3xl rounded-full -mr-32 -mt-32" />
            
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-brand-highlight" /> Conversational AI Assistant
            </h3>
            
            <div className="bg-black/40 border border-white/10 rounded-xl p-4 mb-4 flex flex-col h-[300px]">
              <div className="flex-1 overflow-y-auto space-y-4 pr-2 mb-4 scrollbar-hide">
                {chatLog.map((chat, idx) => (
                  <div key={idx} className={`flex ${chat.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] p-3 rounded-xl text-sm leading-relaxed ${chat.role === 'user' ? 'bg-brand-primary text-white rounded-br-none' : 'bg-white/10 text-gray-200 rounded-bl-none border border-white/5'}`}>
                      {chat.content}
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="max-w-[80%] p-3 rounded-xl bg-white/5 border border-white/5 text-gray-400 rounded-bl-none flex items-center gap-2">
                      <Bot className="w-4 h-4 animate-pulse" /> AI is thinking...
                    </div>
                  </div>
                )}
              </div>
              
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleChatSubmit()}
                  placeholder="Ask about ROI, prices, market trends..." 
                  className="flex-1 bg-black/50 border border-white/10 rounded-lg px-4 py-2 outline-none text-white text-sm focus:border-brand-accent transition-colors"
                />
                <button 
                  onClick={handleChatSubmit}
                  disabled={isTyping || !prompt}
                  className="px-4 py-2 bg-brand-primary rounded-lg text-sm font-semibold hover:bg-brand-accent transition-colors disabled:opacity-50"
                >
                  Analyze
                </button>
              </div>
            </div>

            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
              {["Best ROI cities 2026", "Commercial vs Residential yield", "Impact of interest rates"].map(tag => (
                <button 
                  key={tag} 
                  onClick={() => setPrompt(tag)}
                  className="whitespace-nowrap px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300 hover:bg-white/10 transition-colors"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* AI generated report container */}
          <div className="glass-card rounded-2xl p-8 border border-brand-accent/20 bg-brand-primary/5 min-h-[300px]">
             <div className="flex items-center gap-3 mb-6">
               <Briefcase className="w-6 h-6 text-brand-highlight" />
               <h3 className="text-xl font-bold">Portfolio Recommendation Strategy</h3>
             </div>
             
             <div className="space-y-4">
               <div className="p-4 bg-black/30 rounded-xl border border-white/5 border-l-4 border-l-valuation-high">
                 <h4 className="font-semibold mb-1 text-sm">Aggressive Growth Allocation</h4>
                 <p className="text-gray-400 text-sm">Shift 30% of liquid assets into Tier-2 city commercial spaces. The model identifies a 94% probability of market outperformance in these zones over the next 24 months.</p>
               </div>
               <div className="p-4 bg-black/30 rounded-xl border border-white/5 border-l-4 border-l-brand-highlight">
                 <h4 className="font-semibold mb-1 text-sm">Hold & Monitor</h4>
                 <p className="text-gray-400 text-sm">Maintain current residential holdings in Tier-1 city centers. Capital appreciation is plateauing, but rental yields remain robust at 4.2%.</p>
               </div>
             </div>
             
             <button className="mt-6 flex items-center gap-2 text-sm text-brand-highlight hover:text-white transition-colors font-medium">
               Generate Full PDF Report <ArrowRight className="w-4 h-4" />
             </button>
          </div>
        </div>

        {/* Real-time Alerts */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="font-semibold text-lg mb-4">Live Market Alerts</h3>
          
          {mockInsights.map((insight, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card rounded-xl p-5 border border-white/5 hover:border-white/20 transition-all cursor-pointer"
            >
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg bg-black/50 border border-white/5 ${insight.color}`}>
                  <insight.icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-medium text-sm mb-1">{insight.title}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">{insight.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
