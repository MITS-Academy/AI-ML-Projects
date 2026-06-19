"use client";

import { motion } from "framer-motion";
import { User, Plus, Settings, HeartPulse, Activity } from "lucide-react";

export default function FamilyProfilesPage() {
  const profiles = [
    { name: "John Doe", role: "Primary Account", age: 42, score: 82, color: "from-primary to-secondary" },
    { name: "Jane Doe", role: "Spouse", age: 39, score: 94, color: "from-emerald-400 to-teal-500" },
    { name: "Sammy Doe", role: "Child", age: 12, score: 98, color: "from-amber-400 to-orange-500" },
    { name: "Robert Doe", role: "Elderly Parent", age: 71, score: 68, color: "from-accent to-purple-500" }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Family Health Profiles</h1>
          <p className="text-gray-400 mt-1">Manage and track health records for your entire family securely.</p>
        </div>
        <button className="px-4 py-2 bg-primary text-white rounded-xl font-bold hover:bg-primary/90 transition-all flex items-center gap-2 shadow-lg shadow-primary/20">
          <Plus className="w-5 h-5" /> Add Profile
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {profiles.map((profile, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6 border-white/5 hover:border-white/20 transition-all cursor-pointer group"
          >
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${profile.color} p-[2px]`}>
                  <div className="w-full h-full bg-background rounded-full flex items-center justify-center border-2 border-background">
                    <User className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{profile.name}</h3>
                  <p className="text-xs font-medium text-gray-400">{profile.role} • Age {profile.age}</p>
                </div>
              </div>
              <button className="text-gray-500 hover:text-white transition-colors">
                <Settings className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6 p-4 bg-black/30 rounded-xl border border-white/5">
              <div>
                <p className="text-xs text-gray-500 mb-1 flex items-center gap-1"><HeartPulse className="w-3 h-3 text-primary" /> Health Score</p>
                <p className={`text-xl font-black ${profile.score < 75 ? 'text-accent' : 'text-emerald-400'}`}>{profile.score} <span className="text-xs text-gray-500 font-normal">/ 100</span></p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1 flex items-center gap-1"><Activity className="w-3 h-3 text-secondary" /> Recent Reports</p>
                <p className="text-xl font-bold text-white">4</p>
              </div>
            </div>

            <button className="w-full mt-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-lg text-sm font-bold transition-colors group-hover:bg-primary/20 group-hover:text-primary">
              View Dashboard
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
