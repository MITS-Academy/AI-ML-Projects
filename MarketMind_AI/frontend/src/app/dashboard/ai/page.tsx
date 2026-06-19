"use client";

import React, { useState } from 'react';
import { Bot, Sparkles, AlertTriangle, TrendingUp, Search } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AIChatPage() {
  const [prompt, setPrompt] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [chatLog, setChatLog] = useState([
    { role: 'ai', content: 'Hello! I am MarketMind AI, your Financial Intelligence Assistant. Ask me about stock forecasts, market sentiment, or portfolio strategy.' }
  ]);

  const handleChatSubmit = async () => {
    if (!prompt.trim()) return;
    
    const userMessage = { role: 'user', content: prompt };
    setChatLog(prev => [...prev, userMessage]);
    setPrompt("");
    setIsTyping(true);

    try {
      const res = await fetch('http://127.0.0.1:8005/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage.content })
      });
      const data = await res.json();
      
      setTimeout(() => {
        setChatLog(prev => [...prev, { role: 'ai', content: data.reply || "I encountered an error." }]);
        setIsTyping(false);
      }, 800);
    } catch (err) {
      setIsTyping(false);
      setChatLog(prev => [...prev, { role: 'ai', content: "Failed to connect to AI server. Please make sure the backend is running." }]);
    }
  };

  return (
    <div className="p-8 pb-24 h-[calc(100vh-64px)] flex flex-col">
      <div className="mb-6 shrink-0">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Bot className="w-8 h-8 text-finance-highlight" />
          Conversational AI Assistant
        </h1>
        <p className="text-gray-400 mt-2">Chat with a specialized financial language model trained on Bloomberg data.</p>
      </div>

      <div className="flex-1 flex flex-col glass-card rounded-2xl border border-white/5 overflow-hidden">
        {/* Chat History */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {chatLog.map((chat, idx) => (
            <div key={idx} className={`flex ${chat.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[70%] p-4 rounded-2xl text-sm leading-relaxed ${chat.role === 'user' ? 'bg-finance-highlight text-finance-dark font-medium rounded-br-none' : 'bg-black/40 text-gray-200 rounded-bl-none border border-white/5'}`}>
                {chat.content}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="max-w-[70%] p-4 rounded-2xl bg-black/40 border border-white/5 text-gray-400 rounded-bl-none flex items-center gap-2 text-sm">
                <Bot className="w-4 h-4 animate-pulse text-finance-highlight" /> AI is analyzing markets...
              </div>
            </div>
          )}
        </div>
        
        {/* Input Area */}
        <div className="p-4 bg-black/40 border-t border-white/5">
          <div className="flex gap-3">
            <input 
              type="text" 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleChatSubmit()}
              placeholder="E.g., Should I buy TSLA right now? What is the sentiment on AI stocks?" 
              className="flex-1 bg-black/60 border border-white/10 rounded-xl px-5 py-4 outline-none text-white text-sm focus:border-finance-highlight transition-colors"
            />
            <button 
              onClick={handleChatSubmit}
              disabled={isTyping || !prompt}
              className="px-8 py-4 bg-finance-highlight text-finance-dark rounded-xl text-sm font-bold hover:bg-white transition-colors disabled:opacity-50"
            >
              Analyze
            </button>
          </div>
          <div className="flex gap-3 mt-4 overflow-x-auto scrollbar-hide">
            {["Should I buy NVDA?", "Analyze tech sector trends", "Calculate portfolio risk"].map(tag => (
              <button 
                key={tag} 
                onClick={() => setPrompt(tag)}
                className="whitespace-nowrap px-4 py-2 rounded-full bg-white/5 border border-white/5 text-xs text-finance-muted hover:bg-white/10 transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
