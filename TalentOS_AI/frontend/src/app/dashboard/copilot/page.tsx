"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MessageSquare, Send, Bot, User, Brain } from "lucide-react";

type Message = {
  role: "user" | "copilot";
  text: string;
};

export default function RecruiterCopilot() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "copilot", text: "Hello! I am your AI Recruiter Copilot. How can I assist you with sourcing and screening talent today?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    
    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: "user", text: userMsg }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:8010/api/copilot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: userMsg }),
      });
      const data = await res.json();
      
      setMessages(prev => [...prev, { role: "copilot", text: data.response || "I couldn't process that request right now." }]);
    } catch (e) {
      console.error(e);
      setMessages(prev => [...prev, { role: "copilot", text: "Connection error. Please ensure the backend ML engine is running." }]);
    }
    
    setLoading(false);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-120px)] max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white flex items-center">
          <MessageSquare className="w-8 h-8 text-primary mr-3" />
          Recruiter Copilot
        </h1>
        <p className="text-gray-400 mt-2">Conversational talent intelligence. Ask me to find candidates, explain scores, or analyze skill gaps.</p>
      </div>

      <div className="flex-1 glass-card overflow-hidden flex flex-col">
        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((msg, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex items-start space-x-4 ${msg.role === "user" ? "flex-row-reverse space-x-reverse" : ""}`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${msg.role === "user" ? "bg-blue-600" : "bg-gradient-to-br from-purple-500 to-blue-500"}`}>
                {msg.role === "user" ? <User className="w-5 h-5 text-white" /> : <Brain className="w-5 h-5 text-white" />}
              </div>
              <div className={`max-w-[80%] rounded-2xl p-4 ${msg.role === "user" ? "bg-blue-600/20 text-blue-100 rounded-tr-none border border-blue-500/30" : "bg-white/5 text-gray-200 rounded-tl-none border border-white/10"}`}>
                <p className="leading-relaxed">{msg.text}</p>
              </div>
            </motion.div>
          ))}
          {loading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-start space-x-4">
               <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shrink-0">
                <Brain className="w-5 h-5 text-white animate-pulse" />
              </div>
              <div className="bg-white/5 rounded-2xl rounded-tl-none p-4 flex space-x-2 border border-white/10">
                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 bg-black/40 border-t border-gray-800/50">
          <div className="relative flex items-center">
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="e.g., 'Find me React developers with AWS experience'..."
              className="w-full bg-black/50 border border-gray-700 rounded-full pl-6 pr-14 py-4 text-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-inner"
            />
            <button 
              onClick={sendMessage}
              disabled={loading || !input.trim()}
              className="absolute right-2 p-2 bg-primary hover:bg-blue-600 text-white rounded-full transition-colors disabled:opacity-50"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
