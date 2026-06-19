"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, Mic, Image as ImageIcon, ChevronDown, Sparkles, BrainCircuit, X, FileText, Check } from 'lucide-react';
import { motion } from 'framer-motion';

const MODELS = ["GPT-4 Omni", "Claude 3 Opus", "Gemini 2.0", "Llama 3 Local"];

export default function ChatPage() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<any[]>([
    {
      id: 1,
      role: 'ai',
      content: "Hello! I'm OmniMind. How can I help you today? You can ask me to write code, analyze data, or summarize documents.",
      thinking: false
    }
  ]);
  const [isThinking, setIsThinking] = useState(false);
  const [model, setModel] = useState("GPT-4 Omni");
  const [showModelMenu, setShowModelMenu] = useState(false);
  const [attachments, setAttachments] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isThinking]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setAttachments(prev => [...prev, ...Array.from(e.target.files!)]);
      // Reset the input value so the same file can be re-selected
      e.target.value = '';
    }
  };

  const removeAttachment = (index: number) => {
    setAttachments(prev => prev.filter((_, i) => i !== index));
  };

  const handleSend = async () => {
    if (!input.trim() && attachments.length === 0) return;

    const userMessageContent = input;
    const currentAttachments = attachments.map(a => a.name);
    const currentModel = model;

    // Add user message immediately
    setMessages(prev => [...prev, { 
      id: Date.now(), 
      role: 'user', 
      content: userMessageContent,
      attachments: currentAttachments
    }]);

    setInput("");
    setAttachments([]);
    setIsThinking(true);

    try {
      const res = await fetch('http://localhost:8001/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessageContent,
          attachments: currentAttachments,
          model: currentModel
        })
      });

      if (!res.ok) throw new Error(`Server error ${res.status}`);

      const data = await res.json();
      
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        role: 'ai',
        content: data.response,
        thinking: true
      }]);
    } catch (err: any) {
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        role: 'ai',
        content: `⚠️ Could not reach the AI backend. Make sure the FastAPI server is running on port 8001.\n\nError: ${err.message}`,
        thinking: false
      }]);
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <div className="flex flex-col h-full w-full relative">
      
      {/* Top Bar: Model Selector */}
      <div className="h-14 border-b border-white/5 flex items-center justify-between px-6 bg-[#0f0f12]/80 backdrop-blur-md absolute top-0 left-0 right-0 z-10">
        <div className="relative">
          <button 
            onClick={() => setShowModelMenu(!showModelMenu)}
            className="flex items-center gap-2 text-sm font-medium text-slate-300 cursor-pointer hover:text-white transition-colors"
          >
            OmniMind <span className="text-purple-400">{model}</span> <ChevronDown className="w-4 h-4 text-slate-500" />
          </button>
          
          {/* Model Dropdown */}
          {showModelMenu && (
            <div className="absolute top-10 left-0 w-56 glass-panel bg-[#18181b] border border-white/10 rounded-xl shadow-2xl py-2 z-50">
              {MODELS.map(m => (
                <button 
                  key={m} 
                  onClick={() => { setModel(m); setShowModelMenu(false); }}
                  className={`w-full text-left px-4 py-2.5 text-sm flex items-center justify-between hover:bg-white/5 transition-colors ${model === m ? 'text-purple-400' : 'text-slate-300'}`}
                >
                  {m}
                  {model === m && <Check className="w-4 h-4 text-purple-400" />}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="flex items-center gap-3">
          <button className="px-3 py-1.5 rounded-md bg-white/5 hover:bg-white/10 text-xs font-medium flex items-center gap-2">
            <Sparkles className="w-3 h-3 text-purple-400" /> Web Search: Off
          </button>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto pt-20 pb-32 px-4 md:px-20 scroll-smooth">
        <div className="max-w-4xl mx-auto space-y-8">
          {messages.map((msg) => (
            <motion.div 
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                msg.role === 'user' ? 'bg-slate-700' : 'bg-gradient-to-br from-purple-500 to-blue-600'
              }`}>
                {msg.role === 'user' ? (
                  <div className="text-xs font-bold text-white">U</div>
                ) : (
                  <BrainCircuit className="w-5 h-5 text-white" />
                )}
              </div>
              
              <div className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'} max-w-[80%]`}>
                
                {/* Reasoning UI */}
                {msg.role === 'ai' && msg.thinking && (
                  <div className="mb-2 px-3 py-2 rounded-lg bg-white/5 border border-white/5 text-xs text-slate-400 font-mono w-full max-w-sm">
                    <div className="flex items-center gap-2 mb-1 text-purple-400">
                      <Sparkles className="w-3 h-3" /> Reasoning Process
                    </div>
                    <ul className="space-y-1 pl-4 list-disc marker:text-slate-600">
                      <li>✓ Analyzed intent</li>
                      <li>✓ Searched knowledge base</li>
                      <li>✓ Synthesized response</li>
                    </ul>
                  </div>
                )}

                <div className={`px-5 py-3.5 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-[#27272a] text-white rounded-tr-sm' 
                    : 'bg-transparent text-slate-200'
                }`}>
                  {msg.attachments && msg.attachments.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-2">
                      {msg.attachments.map((name: string, i: number) => (
                         <div key={i} className="flex items-center gap-1 bg-white/10 text-xs px-2 py-1.5 rounded-md border border-white/5 text-slate-300">
                           <FileText className="w-3 h-3" /> {name}
                         </div>
                      ))}
                    </div>
                  )}
                  <div className="whitespace-pre-wrap">{msg.content}</div>
                </div>
              </div>
            </motion.div>
          ))}

          {isThinking && (
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center">
                <BrainCircuit className="w-5 h-5 text-white animate-pulse" />
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <div className="w-2 h-2 rounded-full bg-purple-500 animate-bounce" />
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: '0.2s' }} />
                <div className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: '0.4s' }} />
                <span className="ml-2 text-xs">Thinking...</span>
              </div>
            </div>
          )}

          {/* Invisible scroll anchor */}
          <div ref={chatEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#09090b] via-[#09090b] to-transparent">
        <div className="max-w-4xl mx-auto relative">
          <div className="glass-panel bg-[#18181b]/90 border border-white/10 rounded-2xl flex flex-col focus-within:border-purple-500/50 focus-within:shadow-[0_0_20px_rgba(168,85,247,0.15)] transition-all">
            {/* Attachments Preview */}
            {attachments.length > 0 && (
              <div className="px-4 pt-3 flex flex-wrap gap-2">
                {attachments.map((file, idx) => (
                  <div key={idx} className="flex items-center gap-2 bg-white/10 text-xs px-3 py-1.5 rounded-lg border border-white/5">
                    {file.type.startsWith('image/') ? <ImageIcon className="w-3 h-3 text-purple-400" /> : <FileText className="w-3 h-3 text-blue-400" />}
                    <span className="max-w-[150px] truncate text-slate-300">{file.name}</span>
                    <button onClick={() => removeAttachment(idx)} className="hover:text-red-400 text-slate-500 transition-colors">
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            <textarea 
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Ask OmniMind anything..."
              className="w-full bg-transparent resize-none p-4 max-h-32 focus:outline-none text-sm placeholder:text-slate-500"
              rows={1}
            />
            <div className="flex items-center justify-between p-3 border-t border-white/5">
              <div className="flex items-center gap-1">
                <input type="file" multiple ref={fileInputRef} className="hidden" onChange={handleFileChange} />
                <input type="file" multiple accept="image/*" ref={imageInputRef} className="hidden" onChange={handleFileChange} />
                <button onClick={() => fileInputRef.current?.click()} className="p-2 rounded-lg hover:bg-white/5 text-slate-400 transition-colors" title="Attach File">
                  <Paperclip className="w-4 h-4" />
                </button>
                <button onClick={() => imageInputRef.current?.click()} className="p-2 rounded-lg hover:bg-white/5 text-slate-400 transition-colors" title="Upload Image">
                  <ImageIcon className="w-4 h-4" />
                </button>
                <button className="p-2 rounded-lg hover:bg-white/5 text-slate-400 transition-colors" title="Voice Input">
                  <Mic className="w-4 h-4" />
                </button>
              </div>
              <button 
                onClick={handleSend}
                disabled={!input.trim() && attachments.length === 0}
                className={`p-2 rounded-lg transition-colors ${
                  (input.trim() || attachments.length > 0) ? 'bg-purple-600 text-white hover:bg-purple-500' : 'bg-white/5 text-slate-500'
                }`}
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="text-center mt-2 text-[10px] text-slate-500">
            OmniMind AI can make mistakes. Consider verifying critical information.
          </div>
        </div>
      </div>

    </div>
  );
}
