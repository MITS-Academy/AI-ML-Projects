"use client";

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Plus, ThumbsUp, ChevronDown, Info } from 'lucide-react';

export default function RecommendationFeed() {
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [activeItem, setActiveItem] = useState<string | null>(null);

  useEffect(() => {
    fetch('http://localhost:8001/api/recommendations/feed')
      .then(res => res.json())
      .then(data => setRecommendations(data.recommendations))
      .catch(console.error);
  }, []);

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Personalized Feed</h1>
        <p className="text-slate-400">Content highly tailored to your behavioral footprint and segment.</p>
      </div>

      <div className="space-y-12">
        <div>
          <h2 className="text-xl font-bold text-white mb-6">Top Picks For You</h2>
          <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4">
            {recommendations.slice(0, 4).map((rec, idx) => (
              <motion.div 
                key={rec.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="min-w-[280px] shrink-0 group relative cursor-pointer"
                onMouseEnter={() => setActiveItem(rec.id)}
                onMouseLeave={() => setActiveItem(null)}
              >
                <div className="h-40 bg-gradient-to-br from-purple-900/40 to-pink-900/40 rounded-xl overflow-hidden relative border border-white/5 group-hover:border-purple-500/50 transition-colors">
                  {/* Mock Thumbnail Image Background */}
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors" />
                  
                  {/* Confidence Badge */}
                  <div className="absolute top-3 right-3 px-2 py-1 bg-green-500 text-black text-xs font-bold rounded shadow-lg">
                    {rec.confidence_score}% Match
                  </div>

                  <div className="absolute bottom-0 left-0 p-4 w-full bg-gradient-to-t from-black/90 to-transparent">
                    <h3 className="font-bold text-white text-lg">{rec.item.title}</h3>
                    <p className="text-xs text-slate-300">{rec.item.genre.join(" • ")}</p>
                  </div>
                </div>

                {/* Interactive Expand Card (Netflix Style) */}
                {activeItem === rec.id && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-full left-0 mt-2 w-full glass-panel p-4 rounded-xl z-50 shadow-2xl"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <button className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:bg-slate-200"><Play className="w-4 h-4 fill-current" /></button>
                      <button className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center hover:border-white border border-slate-600"><Plus className="w-4 h-4" /></button>
                      <button className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center hover:border-white border border-slate-600"><ThumbsUp className="w-4 h-4" /></button>
                      <button className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center hover:border-white border border-slate-600 ml-auto"><ChevronDown className="w-4 h-4" /></button>
                    </div>
                    
                    <div className="text-xs text-slate-300 mb-2 flex items-center gap-2">
                      <span className="text-green-400 font-bold">{rec.similarity_score}% Similarity</span>
                      <span className="border border-slate-600 px-1 rounded text-[10px] uppercase">{rec.item.type}</span>
                    </div>

                    <div className="text-xs text-slate-400 flex items-start gap-2 bg-black/40 p-2 rounded-lg border border-white/5">
                      <Info className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                      <p><strong>Why recommended:</strong> {rec.reasoning}</p>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold text-white mb-6">Because you watched Documentaries</h2>
          <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4">
            {recommendations.slice(4, 8).map((rec, idx) => (
              <motion.div 
                key={rec.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="min-w-[280px] shrink-0"
              >
                <div className="h-40 bg-gradient-to-br from-blue-900/40 to-teal-900/40 rounded-xl overflow-hidden relative border border-white/5 hover:border-blue-500/50 transition-colors">
                  <div className="absolute top-3 right-3 px-2 py-1 bg-green-500/80 text-white text-xs font-bold rounded shadow-lg backdrop-blur-md">
                    {rec.confidence_score}% Match
                  </div>
                  <div className="absolute bottom-0 left-0 p-4 w-full bg-gradient-to-t from-black/90 to-transparent">
                    <h3 className="font-bold text-white text-lg">{rec.item.title}</h3>
                    <p className="text-xs text-slate-300">{rec.item.genre.join(" • ")}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
