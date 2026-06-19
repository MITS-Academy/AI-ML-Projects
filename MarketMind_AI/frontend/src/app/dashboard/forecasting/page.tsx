"use client";

import React, { useState } from 'react';
import { Bot, Zap, TrendingUp, AlertTriangle, Search, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ForecastingPage() {
  const [ticker, setTicker] = useState('NVDA');
  const [horizon, setHorizon] = useState('30');
  const [modelArch, setModelArch] = useState('Random Forest');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handlePredict = async () => {
    setLoading(true);
    try {
      // Generate deterministic mock data based on ticker name
      const hash = ticker.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
      
      const mockCurrentPrice = 50 + (hash % 450) + (hash * 1.5 % 100);
      const mockVolume = 1000000 + (hash * 10000 % 50000000);
      const mockPeRatio = 10 + (hash % 40);
      const mockRsi = 25 + (hash % 50);
      const mockMacd = -3 + (hash % 6);

      const response = await fetch('http://127.0.0.1:8005/api/forecast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ticker: ticker,
          current_price: mockCurrentPrice,
          volume: mockVolume,
          pe_ratio: mockPeRatio,
          rsi: mockRsi,
          macd: mockMacd,
          horizon: parseInt(horizon),
          model_arch: modelArch
        })
      });
      const data = await response.json();
      setResult(data);
    } catch (err) {
      console.error(err);
      alert("Failed to connect to ML Engine. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 pb-24 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Bot className="w-8 h-8 text-finance-highlight" />
          AI Forecasting Pipeline
        </h1>
        <p className="text-gray-400 mt-2">Run predictive Machine Learning models (Random Forest, LSTM) on live market data.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Input Parameters */}
        <div className="glass-card rounded-2xl p-6 border border-white/5 space-y-6">
          <h3 className="font-semibold text-lg border-b border-white/10 pb-4">Configuration</h3>
          
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-finance-muted mb-1.5 block">Stock Ticker</label>
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-finance-muted" />
                <input 
                  value={ticker}
                  onChange={(e) => setTicker(e.target.value.toUpperCase())}
                  className="w-full bg-black/40 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-white outline-none focus:border-finance-highlight"
                />
              </div>
            </div>
            
            <div>
              <label className="text-sm font-medium text-finance-muted mb-1.5 block">Prediction Horizon</label>
              <select 
                value={horizon}
                onChange={(e) => setHorizon(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-white outline-none focus:border-finance-highlight appearance-none">
                <option value="30">Next 30 Days (Short Term)</option>
                <option value="90">Next 90 Days (Quarterly)</option>
                <option value="365">Next 365 Days (Long Term)</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-finance-muted mb-1.5 block">AI Model Architecture</label>
              <select 
                value={modelArch}
                onChange={(e) => setModelArch(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-white outline-none focus:border-finance-highlight appearance-none">
                <option value="Random Forest">Random Forest Ensemble (Fast)</option>
                <option value="LSTM">LSTM Deep Learning (Accurate)</option>
                <option value="XGBoost">XGBoost (Balanced)</option>
              </select>
            </div>
          </div>

          <button 
            onClick={handlePredict}
            disabled={loading}
            className="w-full py-3 rounded-lg bg-finance-highlight text-finance-dark font-bold hover:bg-white transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Zap className="w-5 h-5" />}
            Run AI Pipeline
          </button>
        </div>

        {/* Prediction Results */}
        <div className="lg:col-span-2">
          {result ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card rounded-2xl p-8 border border-finance-highlight/30 bg-finance-highlight/5 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-finance-highlight/10 blur-3xl rounded-full -mr-32 -mt-32" />
              
              <div className="flex justify-between items-start mb-8">
                <div>
                  <div className="text-finance-highlight font-bold tracking-widest text-sm mb-1">TARGET ACQUIRED</div>
                  <h2 className="text-4xl font-bold">{result.ticker} Forecast</h2>
                </div>
                <div className={`px-4 py-2 rounded-lg font-bold text-lg border ${result.signal.includes('BUY') ? 'bg-finance-up/10 text-finance-up border-finance-up/30' : 'bg-finance-down/10 text-finance-down border-finance-down/30'}`}>
                  {result.signal}
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                <div>
                  <div className="text-sm text-finance-muted mb-1">Current Price</div>
                  <div className="text-xl font-bold">${result.current_price.toFixed(2)}</div>
                </div>
                <div>
                  <div className="text-sm text-finance-muted mb-1">Predicted Price</div>
                  <div className="text-xl font-bold text-white">${result.predicted_price_30d.toFixed(2)}</div>
                </div>
                <div>
                  <div className="text-sm text-finance-muted mb-1">Expected Growth</div>
                  <div className={`text-xl font-bold ${result.expected_growth_pct > 0 ? 'text-finance-up' : 'text-finance-down'}`}>
                    {result.expected_growth_pct > 0 ? '+' : ''}{result.expected_growth_pct}%
                  </div>
                </div>
                <div>
                  <div className="text-sm text-finance-muted mb-1">AI Confidence</div>
                  <div className="text-xl font-bold text-finance-accent">{result.confidence_score}%</div>
                </div>
              </div>

              {/* Explainable AI (XAI) */}
              <div>
                <h3 className="font-semibold mb-4 text-finance-muted flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" /> AI Explainability Factors
                </h3>
                <div className="space-y-3">
                  {result.explainability.map((item: any, idx: number) => (
                    <div key={idx} className="flex gap-3 items-start p-3 rounded-lg bg-black/30 border border-white/5">
                      {item.bullish ? <TrendingUp className="w-5 h-5 text-finance-up shrink-0" /> : <AlertTriangle className="w-5 h-5 text-finance-down shrink-0" />}
                      <div>
                        <div className="font-medium text-sm">{item.factor}</div>
                        <div className="text-xs text-gray-400 mt-0.5">{item.reason}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </motion.div>
          ) : (
            <div className="h-full glass-card rounded-2xl flex flex-col items-center justify-center border border-white/5 border-dashed p-12 text-center">
              <Bot className="w-16 h-16 text-finance-muted/30 mb-4" />
              <h3 className="text-xl font-bold text-finance-muted mb-2">Awaiting Target</h3>
              <p className="text-sm text-finance-muted max-w-xs">Configure your parameters on the left and run the AI pipeline to generate a forecast.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
