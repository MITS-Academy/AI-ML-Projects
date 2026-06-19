"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Bot, Send, User, Zap, Activity, FileText } from "lucide-react";

export default function AIAssistantPage() {
  const [messages, setMessages] = useState([
    { role: "ai", content: "Hello! I am HealthMind AI. I can explain your medical reports, analyze your biomarkers, and provide lifestyle recommendations based on your data. How can I help you today?" }
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { role: "user", content: input }]);
    setInput("");
    
    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: "ai", 
        content: "Based on your recent reports, your LDL cholesterol is slightly elevated (145 mg/dL). I recommend increasing your cardiovascular exercise to 150 minutes per week and reducing saturated fats. Would you like me to generate a specific meal plan?" 
      }]);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-10rem)]">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">AI Health Assistant</h1>
          <p className="text-gray-400 mt-1">Your personal medical intelligence copilot.</p>
        </div>
      </div>

      <div className="flex-1 glass-card border border-white/10 flex flex-col overflow-hidden relative">
        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((msg, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-4 max-w-[80%] ${msg.role === "user" ? "ml-auto flex-row-reverse" : ""}`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                msg.role === "user" ? "bg-gradient-to-br from-primary to-secondary text-white font-bold" : "bg-primary/20 text-primary neon-glow-primary"
              }`}>
                {msg.role === "user" ? "JD" : <Bot className="w-6 h-6" />}
              </div>
              <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                msg.role === "user" ? "bg-primary text-white rounded-tr-none" : "bg-white/5 border border-white/10 text-gray-200 rounded-tl-none"
              }`}>
                {msg.content}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Suggested Prompts */}
        <div className="p-4 bg-black/40 border-t border-white/5 flex gap-2 overflow-x-auto scrollbar-hide">
          {[
            { icon: Activity, text: "Explain my last blood test" },
            { icon: FileText, text: "What does HbA1c mean?" },
            { icon: Zap, text: "How can I improve my energy?" }
          ].map((prompt, i) => (
            <button key={i} onClick={() => setInput(prompt.text)} className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-xs text-gray-300 whitespace-nowrap transition-colors">
              <prompt.icon className="w-3 h-3 text-primary" /> {prompt.text}
            </button>
          ))}
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white/5 border-t border-white/10">
          <div className="relative flex items-center">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask a question about your health..." 
              className="w-full bg-black/50 border border-white/10 rounded-xl py-4 pl-4 pr-14 text-white focus:outline-none focus:border-primary/50 transition-all shadow-inner"
            />
            <button 
              onClick={handleSend}
              className="absolute right-2 p-2 bg-primary hover:bg-primary/90 text-white rounded-lg transition-colors"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          <p className="text-center text-[10px] text-gray-500 mt-2">HealthMind AI provides intelligence, not medical diagnosis. Always consult a doctor.</p>
        </div>
      </div>
    </div>
  );
}
