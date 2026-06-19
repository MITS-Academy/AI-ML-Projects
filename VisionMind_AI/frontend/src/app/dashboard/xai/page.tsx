"use client";

import React, { useState, useEffect, useRef } from 'react';
import { BrainCircuit, ScanEye, Layers, Search, Eye, Send, Bot, User, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ExplainableAIPage() {
  const [activeLayer, setActiveLayer] = useState(3);
  const [image, setImage] = useState<string | null>(null);
  const [predictedClass, setPredictedClass] = useState<string>('Unknown');
  
  // Chat state
  const [messages, setMessages] = useState<{role: string, content: string}[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load persisted state from previous classification
    const savedImg = sessionStorage.getItem('visionmind_last_image');
    const savedClass = sessionStorage.getItem('visionmind_last_class');
    
    if (savedImg) setImage(savedImg);
    if (savedClass) {
      setPredictedClass(savedClass);
      setMessages([
        { role: 'ai', content: `I identified this image as a **${savedClass}**. You can ask me how I came to this conclusion, what specific features I looked at, or why I didn't classify it differently.` }
      ]);
    } else {
      setMessages([
        { role: 'ai', content: `No recent classification found. Upload an image in the Classification tab first. But I can still answer general XAI questions.` }
      ]);
    }
  }, []);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages]);

  const explanations = [
    "Layer 1: Identifies basic edges, vertical lines, and strong gradients.",
    "Layer 2: Detects rudimentary textures and recurring patterns.",
    "Layer 3: Maps object boundaries, curves, and contours.",
    "Layer 4: High-level semantic features (eyes, wheels, logos).",
    "Layer 5: Fully connected layer calculating class probabilities."
  ];

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsTyping(true);

    try {
      const res = await fetch('http://localhost:8002/api/vision/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg, context_class: predictedClass })
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'ai', content: data.response }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', content: "Error connecting to Explainable AI engine." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto h-[90vh] flex flex-col">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Explainable AI (XAI) Lab</h1>
        <p className="text-slate-400">Interact with the model to understand feature extraction and heatmaps.</p>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 pb-6 min-h-0">
        
        {/* Left Column: Heatmap & Layers (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-6 h-full min-h-0">
          {/* Main Heatmap Viewer */}
          <div className="vision-panel p-6 rounded-3xl flex-1 flex flex-col relative overflow-hidden group min-h-0">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-white flex items-center gap-2"><Eye className="text-teal-400 w-5 h-5" /> Grad-CAM Heatmap</h3>
              <div className="px-3 py-1 bg-teal-500/10 text-teal-400 border border-teal-500/20 rounded-full text-xs font-bold shadow-lg">
                Prediction Context: {predictedClass}
              </div>
            </div>

            <div className="flex-1 w-full relative bg-slate-900 rounded-2xl overflow-hidden border border-white/5 flex items-center justify-center min-h-0">
              {image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={image} alt="Analyzed" className="absolute inset-0 w-full h-full object-cover mix-blend-luminosity opacity-40" />
              ) : (
                <div className="flex flex-col items-center justify-center text-slate-500">
                  <AlertCircle className="w-10 h-10 mb-2 opacity-50" />
                  <p className="text-sm">No image loaded. Go to Classification tab first.</p>
                </div>
              )}
              
              {/* Mock Heatmap Overlay using Radial Gradients */}
              {image && (
                <>
                  <motion.div 
                    animate={{ scale: [1, 1.05, 1], opacity: [0.6, 0.8, 0.6] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute w-1/2 h-1/2 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-500 via-yellow-500/50 to-transparent blur-xl mix-blend-screen"
                    style={{ top: '20%', left: '30%' }}
                  />
                  <motion.div 
                    animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.7, 0.4] }}
                    transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                    className="absolute w-1/3 h-1/3 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-orange-500 via-red-500/40 to-transparent blur-xl mix-blend-screen"
                    style={{ top: '40%', right: '20%' }}
                  />
                </>
              )}
              
              {/* Scanline */}
              <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20 pointer-events-none" />
            </div>
          </div>

          {/* Network Layers Explorer */}
          <div className="vision-panel p-5 rounded-3xl h-48 flex-shrink-0 flex flex-col md:flex-row gap-6">
            <div className="flex-1 space-y-2 overflow-y-auto hide-scrollbar">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">CNN Architecture</h3>
              {[1, 2, 3, 4, 5].map((layer) => (
                <button 
                  key={layer}
                  onClick={() => setActiveLayer(layer)}
                  className={`w-full text-left px-3 py-2 rounded-lg border transition-all flex items-center justify-between text-xs ${
                    activeLayer === layer 
                    ? 'bg-teal-500/10 border-teal-500/30 text-teal-300 shadow-[inset_0_0_10px_rgba(20,184,166,0.1)]' 
                    : 'border-white/5 text-slate-400 hover:bg-white/5'
                  }`}
                >
                  <span className="font-mono">ResNet Block {layer}</span>
                  {activeLayer === layer && <ScanEye className="w-3 h-3 text-teal-400" />}
                </button>
              ))}
            </div>
            <div className="flex-1 flex flex-col bg-black/40 rounded-xl p-4 border border-white/5">
              <h3 className="text-xs font-bold text-teal-400 flex items-center gap-2 mb-2 uppercase"><Search className="w-3 h-3" /> Extracted Features</h3>
              <p className="text-sm text-slate-300 leading-relaxed font-mono mt-2">
                {explanations[activeLayer - 1]}
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Conversational AI (5 cols) */}
        <div className="lg:col-span-5 flex flex-col h-full min-h-0">
          <div className="vision-panel rounded-3xl flex-1 flex flex-col overflow-hidden relative">
            <div className="p-4 border-b border-white/5 bg-white/5 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-teal-500/20 flex items-center justify-center">
                <BrainCircuit className="w-4 h-4 text-teal-400" />
              </div>
              <div>
                <h3 className="font-bold text-white text-sm">XAI Assistant</h3>
                <p className="text-xs text-slate-400">Ask why the model made this decision</p>
              </div>
            </div>

            <div 
              ref={chatRef}
              className="flex-1 overflow-y-auto p-4 space-y-4 hide-scrollbar bg-black/20"
            >
              <AnimatePresence>
                {messages.map((m, i) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={i} 
                    className={`flex gap-3 max-w-[85%] ${m.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
                  >
                    <div className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center border ${
                      m.role === 'ai' ? 'bg-slate-900 border-teal-500/30 text-teal-400 shadow-[0_0_10px_rgba(20,184,166,0.2)]' : 'bg-slate-800 border-white/10 text-white'
                    }`}>
                      {m.role === 'ai' ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                    </div>
                    <div className={`p-3 rounded-2xl text-sm leading-relaxed ${
                      m.role === 'user' ? 'bg-white/10 text-white rounded-tr-none border border-white/5' : 'bg-slate-900/80 text-slate-200 border border-teal-500/20 rounded-tl-none shadow-lg'
                    }`}>
                      {m.content.split('**').map((part, idx) => idx % 2 === 1 ? <strong key={idx} className="text-teal-300 font-bold">{part}</strong> : part)}
                    </div>
                  </motion.div>
                ))}
                {isTyping && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3 max-w-[85%]">
                    <div className="w-8 h-8 shrink-0 rounded-full bg-slate-900 border border-teal-500/30 flex items-center justify-center text-teal-400">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-900/80 border border-teal-500/20 rounded-tl-none flex gap-1 items-center">
                      <div className="w-2 h-2 rounded-full bg-teal-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-2 h-2 rounded-full bg-teal-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-2 h-2 rounded-full bg-teal-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="p-3 border-t border-white/5 bg-black/40">
              <form onSubmit={sendMessage} className="flex gap-2">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="e.g. Why did you classify this as a Golden Retriever?"
                  className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2.5 text-sm focus:outline-none focus:border-teal-500/50 text-white placeholder:text-slate-500 transition-colors"
                />
                <button type="submit" disabled={!input.trim()} className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center disabled:opacity-50 hover:bg-teal-400 transition-colors shrink-0 shadow-[0_0_15px_rgba(20,184,166,0.4)]">
                  <Send className="w-4 h-4 text-slate-900 ml-0.5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
