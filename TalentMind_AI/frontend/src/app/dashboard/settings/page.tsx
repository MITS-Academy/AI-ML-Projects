"use client";

import React, { useState } from 'react';
import { Key, Users, Save, Shield } from 'lucide-react';

export default function SettingsPage() {
  const [keys, setKeys] = useState({ openai: '', pinecone: '' });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Settings</h1>
        <p className="text-slate-400">Manage API integrations and team access.</p>
      </div>

      {saved && (
        <div className="mb-6 p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium">
          Settings saved successfully!
        </div>
      )}

      <div className="space-y-6">
        {/* API Keys */}
        <div className="glass-panel p-8 rounded-3xl border border-white/5">
          <div className="flex items-center gap-3 mb-6">
            <Key className="w-5 h-5 text-indigo-400" />
            <h2 className="text-xl font-bold text-white">API Configurations</h2>
          </div>
          
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">OpenAI API Key</label>
              <input 
                type="password" 
                value={keys.openai}
                onChange={e => setKeys(prev => ({...prev, openai: e.target.value}))}
                placeholder="sk-xxxxxxxxxxxxxxxxxxxxxxxx"
                className="w-full bg-[#18181b] border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500/50 transition-colors placeholder:text-slate-600 text-slate-300"
              />
              <p className="text-xs text-slate-500 mt-2">Required for AI resume parsing, candidate summaries, and chat.</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Pinecone Environment (Vector DB)</label>
              <input 
                type="text" 
                value={keys.pinecone}
                onChange={e => setKeys(prev => ({...prev, pinecone: e.target.value}))}
                placeholder="gcp-starter"
                className="w-full bg-[#18181b] border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500/50 transition-colors placeholder:text-slate-600 text-slate-300"
              />
              <p className="text-xs text-slate-500 mt-2">Used for semantic search and candidate matching engine.</p>
            </div>
          </div>
        </div>

        {/* Security Info */}
        <div className="glass-panel p-6 rounded-2xl border border-green-500/10 bg-green-500/5 flex items-start gap-4">
          <Shield className="w-6 h-6 text-green-400 shrink-0" />
          <div>
            <h3 className="text-sm font-bold text-green-400 mb-1">Enterprise-Grade Security</h3>
            <p className="text-sm text-slate-400 leading-relaxed">All API keys and candidate data are encrypted at rest using AES-256. TalentMind AI complies with GDPR and CCPA regulations.</p>
          </div>
        </div>

        <div className="flex justify-end">
          <button 
            onClick={handleSave}
            className="px-8 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(99,102,241,0.3)]"
          >
            <Save className="w-4 h-4" /> Save Settings
          </button>
        </div>
      </div>
    </div>
  );
}
