"use client";

import React, { useState } from 'react';
import { Search, Map as MapIcon, SlidersHorizontal, Star, MapPin, Building2, Layers } from 'lucide-react';
import { motion } from 'framer-motion';

export default function PropertySearchPage() {
  const [view, setView] = useState<'map' | 'list'>('map');

  const mockProperties = [
    { id: 1, title: "Luxury Penthouse", location: "Worli Sea Face", price: "₹ 12.5 Cr", yield: "3.2%", score: 94 },
    { id: 2, title: "Commercial IT Park Space", location: "Andheri East", price: "₹ 4.2 Cr", yield: "6.8%", score: 88 },
    { id: 3, title: "Premium 3BHK Apartment", location: "Bandra West", price: "₹ 6.8 Cr", yield: "4.1%", score: 92 },
    { id: 4, title: "Upcoming Residential Tech-Hub", location: "Powai", price: "₹ 3.5 Cr", yield: "4.5%", score: 85 },
  ];

  return (
    <div className="h-full flex flex-col">
      {/* Search Header */}
      <div className="p-6 border-b border-white/5 bg-[#0a0a0f] z-10">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Search className="w-6 h-6 text-brand-primary" /> Neighborhood Intelligence
          </h1>
          
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg w-full md:w-80">
              <MapPin className="w-4 h-4 text-gray-400" />
              <input type="text" placeholder="Search areas or ZIP codes..." className="bg-transparent border-none outline-none text-sm w-full text-white" />
            </div>
            <button className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <SlidersHorizontal className="w-5 h-5 text-gray-300" />
            </button>
            <div className="flex bg-white/5 border border-white/10 rounded-lg p-1">
              <button 
                onClick={() => setView('map')}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${view === 'map' ? 'bg-brand-primary text-white' : 'text-gray-400 hover:text-white'}`}
              >
                Map
              </button>
              <button 
                onClick={() => setView('list')}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${view === 'list' ? 'bg-brand-primary text-white' : 'text-gray-400 hover:text-white'}`}
              >
                List
              </button>
            </div>
          </div>
        </div>
        
        {/* Filter Pills */}
        <div className="flex gap-2 mt-4 overflow-x-auto pb-1 scrollbar-hide">
          {["High Rental Yield", "Under Market Value", "High Growth Potential", "Commercial", "Residential"].map(filter => (
            <button key={filter} className="whitespace-nowrap px-4 py-1.5 rounded-full border border-white/10 bg-black/20 text-xs font-medium hover:border-brand-accent transition-colors">
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden relative">
        
        {/* Left List View (Visible on Desktop) */}
        <div className={`w-full md:w-96 border-r border-white/5 bg-[#0a0a0f] overflow-y-auto p-4 space-y-4 ${view === 'map' ? 'hidden md:block' : 'block'}`}>
          <p className="text-sm text-gray-400 mb-4 font-medium">Found {mockProperties.length} high-match properties</p>
          
          {mockProperties.map((prop) => (
            <div key={prop.id} className="glass-card p-4 rounded-xl border border-white/5 hover:border-brand-primary/50 cursor-pointer group transition-all">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-white group-hover:text-brand-highlight transition-colors">{prop.title}</h3>
                <span className="flex items-center gap-1 text-xs font-bold text-amber-400 bg-amber-400/10 px-2 py-1 rounded">
                  <Star className="w-3 h-3 fill-amber-400" /> {prop.score}
                </span>
              </div>
              <p className="text-sm text-gray-400 flex items-center gap-1 mb-3">
                <MapPin className="w-3 h-3" /> {prop.location}
              </p>
              <div className="flex justify-between items-end pt-3 border-t border-white/5">
                <div>
                  <p className="text-xs text-gray-500 mb-0.5">Est. Value</p>
                  <p className="font-bold text-lg">{prop.price}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500 mb-0.5">Yield</p>
                  <p className="font-semibold text-valuation-high">{prop.yield}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Map View */}
        <div className={`flex-1 bg-black/50 relative ${view === 'list' ? 'hidden md:block' : 'block'}`}>
          {/* Placeholder for actual WebGL Mapbox/Google Maps */}
          <div className="absolute inset-0 opacity-20 bg-[url('https://api.mapbox.com/styles/v1/mapbox/dark-v10/static/72.8777,19.0760,11,0/800x600?access_token=pk.eyJ1IjoiZXhhbXBsZSIsImEiOiJjazB0MzI2cjEwMGQwM21teHRtcXl1eXd6In0.fake_token')] bg-cover bg-center" />
          
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center p-6 glass-card rounded-2xl border border-white/10 max-w-sm">
              <Layers className="w-12 h-12 text-brand-primary mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-bold mb-2">Interactive Map Layer</h3>
              <p className="text-gray-400 text-sm">In production, this area connects to Mapbox GL JS with 3D terrain and custom real estate heatmaps overlay.</p>
            </div>
          </div>

          {/* Floating Map Controls */}
          <div className="absolute bottom-6 right-6 flex flex-col gap-2">
            <button className="w-10 h-10 glass-card rounded-lg flex items-center justify-center hover:bg-white/10">
              <span className="text-xl font-bold">+</span>
            </button>
            <button className="w-10 h-10 glass-card rounded-lg flex items-center justify-center hover:bg-white/10">
              <span className="text-xl font-bold">-</span>
            </button>
            <button className="w-10 h-10 glass-card rounded-lg flex items-center justify-center hover:bg-white/10 mt-2">
              <MapIcon className="w-5 h-5 text-brand-highlight" />
            </button>
          </div>
        </div>
        
      </div>
    </div>
  );
}
