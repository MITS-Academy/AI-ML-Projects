"use client";

import React, { useState } from 'react';
import { Send, Bot, User } from 'lucide-react';

export default function ChatAssistant() {
  const [messages, setMessages] = useState([
    { role: 'ai', content: "I am your AI Recommendation Assistant. I can suggest movies, products, or courses based on your unique behavioral profile. What are you looking for?" }
  ]);
  const [input, setInput] = useState('');

  const sendMsg = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);

    try {
      const res = await fetch('http://localhost:8001/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg })
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'ai', content: data.response }]);
    } catch {
      setMessages(prev => [...prev, { role: 'ai', content: "Error connecting to AI engine." }]);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto h-[calc(100vh-40px)] flex flex-col">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Conversational Recommendations</h1>
        <p className="text-slate-400">Discover items via natural language. Powered by LLMs and Vector Search.</p>
      </div>

      <div className="flex-1 glass-panel rounded-3xl flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((m, i) => (
            <div key={i} className={`flex gap-4 max-w-[80%] ${m.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}>
              <div className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center ${
                m.role === 'ai' ? 'bg-gradient-to-br from-purple-600 to-pink-500' : 'bg-slate-700'
              }`}>
                {m.role === 'ai' ? <Bot className="w-5 h-5 text-white" /> : <User className="w-5 h-5 text-white" />}
              </div>
              <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                m.role === 'user' ? 'bg-purple-600 text-white rounded-tr-none' : 'bg-white/10 text-slate-200 border border-white/5 rounded-tl-none'
              }`}>
                {/* Render basic bold markdown manually for demo */}
                {m.content.split('**').map((part, idx) => idx % 2 === 1 ? <strong key={idx} className="text-white font-bold">{part}</strong> : part)}
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 bg-black/40 border-t border-white/10">
          <form onSubmit={sendMsg} className="flex gap-4">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g. Recommend movies like Interstellar..."
              className="flex-1 bg-white/5 border border-white/10 rounded-full px-6 py-3 text-sm focus:outline-none focus:border-purple-500/50 text-white placeholder:text-slate-500 transition-colors"
            />
            <button type="submit" className="w-12 h-12 rounded-full bg-purple-600 flex items-center justify-center hover:bg-purple-500 transition-colors shrink-0 shadow-[0_0_15px_rgba(168,85,247,0.4)]">
              <Send className="w-5 h-5 text-white ml-1" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
