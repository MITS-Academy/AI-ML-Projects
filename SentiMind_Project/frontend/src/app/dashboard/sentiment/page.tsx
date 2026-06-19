"use client";

import React, { useState } from 'react';
import { UploadCloud, FileText, Search, PlayCircle, Twitter, CheckCircle2 } from 'lucide-react';
import { useSentiment } from '@/context/SentimentContext';

export default function SentimentAnalysisPage() {
  const { addData } = useSentiment();
  const [inputText, setInputText] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleAnalyze = () => {
    if(!inputText) return;
    setIsProcessing(true);
    
    // Simulate API call to FastAPI backend
    setTimeout(() => {
      const mockResult = {
        text: inputText,
        sentiment: inputText.toLowerCase().includes("hate") || inputText.toLowerCase().includes("bad") ? "Negative" : (inputText.toLowerCase().includes("love") ? "Positive" : "Neutral") as any,
        score: Math.floor(Math.random() * 20) + 80,
        emotions: [
          { name: "Satisfaction", value: Math.floor(Math.random() * 50) + 30 },
          { name: "Excitement", value: Math.floor(Math.random() * 50) + 10 },
          { name: "Frustration", value: Math.floor(Math.random() * 30) }
        ],
        topics: ["Extracted Feature", "User Feedback"]
      };
      
      setResult(mockResult);
      addData(mockResult);
      setIsProcessing(false);
    }, 2000);
  };

  return (
    <div className="p-8 pb-20 max-w-6xl mx-auto w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Sentiment Analysis Engine</h1>
        <p className="text-gray-400 mt-1">Upload CSVs, paste social media links, or enter raw text for real-time NLP analysis.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Input Section */}
        <div className="space-y-6">
          <div className="glass-card p-6 rounded-xl border border-white/10">
            <h3 className="font-semibold mb-4">Direct Text Analysis</h3>
            <textarea
              className="w-full h-40 bg-brand-dark/50 border border-white/10 rounded-lg p-4 text-white placeholder-gray-500 focus:outline-none focus:border-brand-accent transition-colors resize-none"
              placeholder="Paste customer review or social media post here..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            />
            <button 
              onClick={handleAnalyze}
              disabled={isProcessing}
              className="w-full mt-4 py-3 bg-brand-accent text-brand-dark font-bold rounded-lg hover:bg-brand-accent/80 transition-colors flex items-center justify-center gap-2"
            >
              {isProcessing ? (
                <div className="w-5 h-5 border-2 border-brand-dark border-t-transparent rounded-full animate-spin" />
              ) : (
                <> <PlayCircle className="w-5 h-5" /> Run Inference Pipeline </>
              )}
            </button>
          </div>

          <div className="glass-card p-6 rounded-xl border border-white/10 border-dashed hover:border-brand-purple/50 transition-colors cursor-pointer flex flex-col items-center justify-center text-center h-48">
            <div className="w-12 h-12 rounded-full bg-brand-purple/20 text-brand-purple flex items-center justify-center mb-3">
              <UploadCloud className="w-6 h-6" />
            </div>
            <p className="font-medium">Upload Bulk Data</p>
            <p className="text-sm text-gray-400 mt-1">Drag and drop CSV or Excel files</p>
          </div>
        </div>

        {/* Results Section */}
        <div className="relative">
          {!result && !isProcessing && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-500 border border-dashed border-white/10 rounded-xl">
              <Search className="w-12 h-12 mb-4 opacity-50" />
              <p>Waiting for data input...</p>
            </div>
          )}

          {isProcessing && (
            <div className="absolute inset-0 flex flex-col items-center justify-center glass-card rounded-xl z-10">
              <div className="w-16 h-16 border-4 border-brand-accent/30 border-t-brand-accent rounded-full animate-spin mb-4" />
              <p className="text-brand-accent font-medium animate-pulse">Running Transformer Models...</p>
              <div className="text-xs text-gray-400 mt-2 space-y-1 text-center">
                <p>Tokenizing text...</p>
                <p>Extracting contextual embeddings...</p>
                <p>Classifying emotional vectors...</p>
              </div>
            </div>
          )}

          {result && !isProcessing && (
            <div className="glass-card rounded-xl p-8 border border-brand-accent/30 bg-glow-blue h-full">
              <div className="flex items-center gap-3 mb-8">
                <CheckCircle2 className="w-8 h-8 text-sentiment-positive" />
                <div>
                  <p className="text-sm text-gray-400 uppercase tracking-widest">Primary Classification</p>
                  <h2 className="text-3xl font-bold text-sentiment-positive">{result.sentiment}</h2>
                </div>
                <div className="ml-auto text-right">
                  <p className="text-sm text-gray-400">Confidence</p>
                  <p className="text-2xl font-mono">{result.score}%</p>
                </div>
              </div>

              <div className="mb-8">
                <h4 className="text-sm text-gray-400 uppercase tracking-widest mb-4">Emotional Breakdown</h4>
                <div className="space-y-4">
                  {result.emotions.map((emotion: any, i: number) => (
                    <div key={i}>
                      <div className="flex justify-between text-sm mb-1">
                        <span>{emotion.name}</span>
                        <span className="font-mono text-gray-400">{emotion.value}%</span>
                      </div>
                      <div className="w-full bg-white/5 rounded-full h-2">
                        <div 
                          className="bg-brand-accent h-2 rounded-full transition-all duration-1000 ease-out" 
                          style={{ width: `${emotion.value}%` }} 
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm text-gray-400 uppercase tracking-widest mb-3">Extracted Topics</h4>
                <div className="flex flex-wrap gap-2">
                  {result.topics.map((topic: string, i: number) => (
                    <span key={i} className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-sm">
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
