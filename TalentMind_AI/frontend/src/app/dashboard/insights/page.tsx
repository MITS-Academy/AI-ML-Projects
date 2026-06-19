"use client";

import React, { useState, useRef, useEffect } from 'react';
import { BrainCircuit, Send, User, Bot, Loader2 } from 'lucide-react';

export default function InsightsPage() {
  const [messages, setMessages] = useState([
    { role: 'ai', content: "Hello! I'm your AI Recruiting Assistant. I can help you find top candidates, compare them, or analyze skill gaps. What would you like to know?" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input;
    setInput("");
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsTyping(true);

    try {
      const res = await fetch('http://localhost:8001/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg })
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'ai', content: data.response }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', content: "Sorry, I couldn't connect to the AI engine." }]);
    } finally {
      setIsTyping(false);
    }
  };

  const formatMessage = (text: string) => {
    return text.split('\n').map((line, i) => {
      // Bold rendering
      let parts = line.split(/(\*\*.*?\*\*)/g).map((part, j) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={j} className="text-white">{part.slice(2, -2)}</strong>;
        }
        return part;
      });

      return <div key={i} className="min-h-[1.5rem]">{parts}</div>;
    });
  };

  return (
    <div className="p-8 max-w-5xl mx-auto h-full flex flex-col">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">AI Insights</h1>
          <p className="text-slate-400">Ask questions about your candidate pool using natural language.</p>
        </div>
        <div className="px-4 py-2 rounded-full glass-panel border border-indigo-500/30 flex items-center gap-2">
          <BrainCircuit className="w-4 h-4 text-indigo-400" />
          <span className="text-sm font-medium text-indigo-300">TalentMind GPT-4 Omni</span>
        </div>
      </div>

      <div className="flex-1 glass-panel rounded-3xl border border-white/5 flex flex-col overflow-hidden min-h-0">
        
        {/* Chat History */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                msg.role === 'ai' ? 'bg-gradient-to-br from-indigo-500 to-teal-500 shadow-[0_0_15px_rgba(99,102,241,0.3)]' : 'bg-slate-800'
              }`}>
                {msg.role === 'ai' ? <Bot className="w-6 h-6 text-white" /> : <User className="w-5 h-5 text-slate-400" />}
              </div>
              <div className={`max-w-[80%] rounded-2xl px-6 py-4 text-sm ${
                msg.role === 'user' 
                  ? 'bg-indigo-600 text-white' 
                  : 'bg-black/40 border border-white/5 text-slate-300'
              }`}>
                {formatMessage(msg.content)}
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-teal-500 flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.3)] shrink-0">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div className="bg-black/40 border border-white/5 rounded-2xl px-6 py-4 text-slate-400 flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" /> Synthesizing candidate data...
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Input Form */}
        <div className="p-4 border-t border-white/5 bg-[#09090b]">
          <form onSubmit={sendMessage} className="relative">
            <input 
              type="text" 
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="E.g., Find Python developers with 3+ years experience..."
              className="w-full bg-[#18181b] border border-white/10 rounded-2xl pl-6 pr-14 py-4 text-slate-200 focus:outline-none focus:border-indigo-500/50 transition-colors placeholder:text-slate-500"
            />
            <button 
              type="submit" 
              disabled={!input.trim() || isTyping}
              className="absolute right-2 top-2 p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 text-white transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
          <div className="flex gap-3 mt-4 text-xs text-slate-500 justify-center">
            <button onClick={() => setInput("Who are the top 3 candidates?")} className="hover:text-indigo-400 transition-colors">"Top 3 candidates"</button>
            <span>•</span>
            <button onClick={() => setInput("What skills are missing from our talent pool?")} className="hover:text-indigo-400 transition-colors">"Skill gap analysis"</button>
            <span>•</span>
            <button onClick={() => setInput("Compare candidate A and B")} className="hover:text-indigo-400 transition-colors">"Compare candidates"</button>
          </div>
        </div>

      </div>
    </div>
  );
}
