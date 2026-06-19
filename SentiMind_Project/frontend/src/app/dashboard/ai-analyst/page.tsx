"use client";

import React, { useState } from 'react';
import { Brain, Send, Bot, User, Sparkles } from 'lucide-react';
import { useSentiment } from '@/context/SentimentContext';

export default function AIAnalystPage() {
  const { getOverallStats } = useSentiment();
  const [messages, setMessages] = useState([
    { role: 'ai', content: "Hello! I am your SentiMind AI Analyst. I have access to all your real-time customer sentiment data, social media trends, and emotional intelligence metrics. Ask me anything about your brand's performance." }
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if(!input.trim()) return;
    
    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput("");

    // Simulate AI response based on keywords and actual data context
    setTimeout(() => {
      const stats = getOverallStats();
      if(!stats) {
        setMessages(prev => [...prev, { role: 'ai', content: "There is no data to analyze yet. Please upload data in the Sentiment Engine first." }]);
        return;
      }

      let aiResponse = "I'm analyzing the data streams for you right now...";
      const lower = userMsg.toLowerCase();
      
      const topEmotion = stats.emotions[0]?.name || "Unknown";
      const topTopic = stats.trendingTopics[0]?.name || "Unknown";
      const positiveHealth = stats.percentages.positive;

      if(lower.includes('decrease') || lower.includes('down') || lower.includes('drop')) {
        aiResponse = `Based on the ${stats.totalAnalyzed} recent mentions, we have a ${stats.percentages.negative}% negative sentiment rate. The primary driver appears to be an increase in '${stats.emotions.find((e:any) => e.name === 'Frustration' || e.name === 'Anger')?.name || 'Negative Emotions'}' tags related to recent discussions.`;
      } else if (lower.includes('positive') || lower.includes('best') || lower.includes('trend')) {
        aiResponse = `The most positive trend right now is around '${topTopic}'. Our NLP engine has extracted highly positive mentions driving a ${positiveHealth}% overall brand health, primarily characterized by '${topEmotion}'.`;
      } else {
        aiResponse = `Looking at the dashboard, overall sentiment is currently ${positiveHealth}% positive. The '${topEmotion}' emotion vector is currently our highest scoring metric out of ${stats.totalAnalyzed} analyzed data points.`;
      }

      setMessages(prev => [...prev, { role: 'ai', content: aiResponse }]);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full bg-brand-dark p-8 pb-20 max-w-5xl mx-auto w-full">
      <div className="mb-6 flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-brand-purple/20 flex items-center justify-center">
          <Brain className="w-7 h-7 text-brand-purple" />
        </div>
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">Conversational AI Analyst <Sparkles className="w-4 h-4 text-brand-accent" /></h1>
          <p className="text-gray-400 text-sm">Query your data using natural language.</p>
        </div>
      </div>

      <div className="flex-1 glass-card rounded-2xl flex flex-col overflow-hidden border border-white/10">
        
        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-brand-accent text-brand-dark' : 'bg-white/10 text-brand-purple'}`}>
                {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
              </div>
              <div className={`max-w-[80%] rounded-2xl p-4 ${msg.role === 'user' ? 'bg-brand-accent text-brand-dark rounded-tr-none' : 'bg-white/5 border border-white/10 rounded-tl-none'}`}>
                <p className={msg.role === 'user' ? 'font-medium' : 'leading-relaxed text-gray-200'}>{msg.content}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-white/10 bg-black/20">
          <div className="relative">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about sentiment trends, recent complaints, or emotional triggers..."
              className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-brand-purple transition-colors pr-16"
            />
            <button 
              onClick={handleSend}
              className="absolute right-2 top-2 bottom-2 w-12 flex items-center justify-center bg-brand-purple text-white rounded-lg hover:bg-brand-purple/80 transition-colors"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          <div className="flex gap-2 mt-3 overflow-x-auto pb-2">
            {["Why is sentiment dropping?", "What are the most positive features?", "Show me shipping complaints."].map((suggestion, i) => (
              <button 
                key={i} 
                onClick={() => setInput(suggestion)}
                className="text-xs px-3 py-1.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 whitespace-nowrap text-gray-400 hover:text-white transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
