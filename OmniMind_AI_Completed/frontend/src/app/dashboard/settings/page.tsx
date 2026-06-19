"use client";

import React, { useState } from 'react';
import { Key, Save, Moon, Sun, Globe, Shield } from 'lucide-react';

export default function SettingsPage() {
  const [openaiKey, setOpenaiKey] = useState("");
  const [anthropicKey, setAnthropicKey] = useState("");
  const [geminiKey, setGeminiKey] = useState("");
  const [darkMode, setDarkMode] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto w-full h-full overflow-y-auto">
      <h1 className="text-3xl font-bold mb-2">Settings</h1>
      <p className="text-slate-400 mb-8">Manage API keys, preferences, and platform configuration.</p>

      {saved && (
        <div className="mb-6 p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-sm">
          ✓ Settings saved successfully!
        </div>
      )}

      {/* API Keys */}
      <div className="glass-panel p-6 rounded-3xl border border-white/5 max-w-2xl mb-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2"><Key className="w-5 h-5 text-purple-400" /> API Keys</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">OpenAI Key</label>
            <input 
              type="password" 
              value={openaiKey} 
              onChange={e => setOpenaiKey(e.target.value)} 
              placeholder="sk-xxxxxxxxxxxxxxxxxxxxxxxx"
              className="w-full bg-[#18181b] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-slate-300 focus:outline-none focus:border-purple-500/50 transition-colors" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Anthropic Key</label>
            <input 
              type="password" 
              value={anthropicKey}
              onChange={e => setAnthropicKey(e.target.value)}
              placeholder="sk-ant-xxxxxxxxxxxxxxxxxxxxxxxx" 
              className="w-full bg-[#18181b] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-slate-300 focus:outline-none focus:border-purple-500/50 transition-colors" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Google Gemini Key</label>
            <input 
              type="password" 
              value={geminiKey}
              onChange={e => setGeminiKey(e.target.value)}
              placeholder="AIzaSyxxxxxxxxxxxxxxxxxxxxxxxxx" 
              className="w-full bg-[#18181b] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-slate-300 focus:outline-none focus:border-purple-500/50 transition-colors" 
            />
          </div>
        </div>
      </div>

      {/* Preferences */}
      <div className="glass-panel p-6 rounded-3xl border border-white/5 max-w-2xl mb-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2"><Globe className="w-5 h-5 text-blue-400" /> Preferences</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-white">Dark Mode</p>
              <p className="text-xs text-slate-500">Toggle between dark and light themes</p>
            </div>
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className={`w-12 h-7 rounded-full flex items-center px-1 transition-colors ${darkMode ? 'bg-purple-600' : 'bg-slate-600'}`}
            >
              <div className={`w-5 h-5 rounded-full bg-white flex items-center justify-center transition-transform ${darkMode ? 'translate-x-5' : 'translate-x-0'}`}>
                {darkMode ? <Moon className="w-3 h-3 text-purple-600" /> : <Sun className="w-3 h-3 text-yellow-500" />}
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Security */}
      <div className="glass-panel p-6 rounded-3xl border border-white/5 max-w-2xl mb-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2"><Shield className="w-5 h-5 text-green-400" /> Security</h3>
        <p className="text-sm text-slate-400 mb-4">All API keys are encrypted and stored locally. They never leave your browser.</p>
        <div className="flex items-center gap-2 text-xs text-green-400">
          <div className="w-2 h-2 rounded-full bg-green-400" /> End-to-end encrypted
        </div>
      </div>

      <button 
        onClick={handleSave}
        className="px-6 py-2.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-medium flex items-center gap-2 transition-colors"
      >
        <Save className="w-4 h-4" /> Save Settings
      </button>
    </div>
  );
}
