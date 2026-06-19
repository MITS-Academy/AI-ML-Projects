"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, MapPin, Maximize, BedDouble, Bath, Clock, Car, Building, Activity, Zap, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function ValuationPage() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<any>(null);
  
  // Form State
  const [formData, setFormData] = useState({
    location: '',
    sq_ft: '',
    bhk: '2 BHK',
    bathrooms: '2',
    age: '',
    parking: '1'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePredict = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setResult(null);

    try {
      const response = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          location: formData.location || "Powai",
          sq_ft: parseInt(formData.sq_ft) || 1200,
          bhk: parseInt(formData.bhk.split(' ')[0]),
          bathrooms: parseInt(formData.bathrooms),
          age: parseInt(formData.age) || 5,
          parking: formData.parking === "None" ? 0 : parseInt(formData.parking.replace('+',''))
        })
      });

      if (!response.ok) throw new Error('API Error');
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error(error);
      alert("Failed to connect to ML Engine.");
    } finally {
      setIsProcessing(false);
    }
  };


  return (
    <div className="p-8 pb-24">
      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Calculator className="w-8 h-8 text-brand-highlight" />
          AI Property Valuation
        </h1>
        <p className="text-gray-400 mt-2">Enter property details to run our advanced machine learning estimation model.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handlePredict} className="glass-card rounded-2xl p-8 border border-white/10">
            <h3 className="text-xl font-semibold mb-6 border-b border-white/10 pb-4">Property Specifications</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-brand-accent" /> Location (City/Area)
                </label>
                <input name="location" value={formData.location} onChange={handleChange} type="text" placeholder="e.g. Bandra West" required className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-accent transition-colors" />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                  <Maximize className="w-4 h-4 text-brand-accent" /> Built-up Area (Sq.Ft)
                </label>
                <input name="sq_ft" value={formData.sq_ft} onChange={handleChange} type="number" placeholder="e.g. 1200" required className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-accent transition-colors" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                  <BedDouble className="w-4 h-4 text-brand-accent" /> Bedrooms (BHK)
                </label>
                <select name="bhk" value={formData.bhk} onChange={handleChange} className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-accent transition-colors appearance-none">
                  <option>1 BHK</option>
                  <option>2 BHK</option>
                  <option>3 BHK</option>
                  <option>4+ BHK</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                  <Bath className="w-4 h-4 text-brand-accent" /> Bathrooms
                </label>
                <select name="bathrooms" value={formData.bathrooms} onChange={handleChange} className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-accent transition-colors appearance-none">
                  <option>1</option>
                  <option>2</option>
                  <option>3</option>
                  <option>4+</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-brand-accent" /> Age of Property (Years)
                </label>
                <input name="age" value={formData.age} onChange={handleChange} type="number" placeholder="e.g. 5" className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-accent transition-colors" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                  <Car className="w-4 h-4 text-brand-accent" /> Parking Spaces
                </label>
                <select name="parking" value={formData.parking} onChange={handleChange} className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-accent transition-colors appearance-none">
                  <option>None</option>
                  <option>1</option>
                  <option>2+</option>
                </select>
              </div>
            </div>

            <div className="mt-8">
              <button 
                type="submit" 
                disabled={isProcessing}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-brand-primary to-brand-accent hover:from-brand-accent hover:to-brand-highlight transition-all font-bold text-lg shadow-lg shadow-brand-primary/30 flex justify-center items-center gap-2 disabled:opacity-70"
              >
                {isProcessing ? (
                  <><Zap className="w-5 h-5 animate-pulse" /> Processing AI Pipeline...</>
                ) : (
                  <><Calculator className="w-5 h-5" /> Run Prediction Engine</>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-1">
          {result ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card rounded-2xl p-6 border border-brand-accent/40 bg-brand-primary/5 h-full"
            >
              <div className="flex items-center gap-2 text-brand-highlight mb-6">
                <CheckCircle2 className="w-5 h-5" />
                <span className="font-semibold">Analysis Complete</span>
              </div>
              
              <div className="mb-8">
                <p className="text-gray-400 text-sm mb-1">Predicted Market Value</p>
                <h2 className="text-4xl font-bold text-white mb-2">{result.price}</h2>
                <p className="text-sm text-gray-400">Estimated Range: {result.priceRange}</p>
              </div>

              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-300">AI Confidence Score</span>
                    <span className="font-bold text-valuation-high">{result.confidence}%</span>
                  </div>
                  <div className="w-full bg-black/50 rounded-full h-2">
                    <div className="bg-valuation-high h-2 rounded-full" style={{ width: `${result.confidence}%` }}></div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-black/30 rounded-xl p-4 border border-white/5">
                    <p className="text-xs text-gray-400 mb-1">Expected ROI</p>
                    <p className="text-xl font-bold text-valuation-high">{result.roi}</p>
                  </div>
                  <div className="bg-black/30 rounded-xl p-4 border border-white/5">
                    <p className="text-xs text-gray-400 mb-1">Risk Level</p>
                    <p className="text-xl font-bold text-valuation-med flex items-center gap-1">
                      <AlertTriangle className="w-4 h-4" /> {result.risk}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <h4 className="font-semibold mb-3 text-sm">Key Price Factors</h4>
                  <div className="space-y-2">
                    {result.factors.map((factor: any, idx: number) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <span className="text-gray-300">{factor.name}</span>
                        <span className={`font-mono ${factor.positive ? 'text-valuation-high' : 'text-valuation-low'}`}>
                          {factor.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="glass-card rounded-2xl p-6 border border-white/5 h-full flex flex-col items-center justify-center text-center text-gray-500 opacity-60">
              <Activity className="w-12 h-12 mb-4" />
              <p>Enter property details and run the engine to generate an AI-powered valuation report.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
