"use client";

import React from 'react';
import { Settings, Shield, Key, Bell, CreditCard } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="p-10 max-w-4xl mx-auto">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-white tracking-tight mb-2">Workspace Settings</h1>
        <p className="text-slate-400">Manage your AI organization, API keys, and deployment nodes.</p>
      </div>

      <div className="space-y-6">
        
        <div className="vision-panel rounded-3xl overflow-hidden">
          <div className="p-6 border-b border-white/5 bg-white/5 flex items-center gap-3">
            <Key className="text-teal-400 w-5 h-5" />
            <h2 className="text-lg font-bold text-white">API Keys & Access</h2>
          </div>
          <div className="p-6">
            <p className="text-sm text-slate-400 mb-4">Use these keys to access the VisionMind Classification API from your edge devices.</p>
            <div className="flex items-center gap-4">
              <input type="password" value="sk_visionmind_99x3a..." readOnly className="flex-1 bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-slate-300 font-mono" />
              <button className="px-6 py-3 rounded-xl bg-teal-500 text-slate-900 font-bold hover:bg-teal-400 transition-colors">Regenerate</button>
            </div>
          </div>
        </div>

        <div className="vision-panel rounded-3xl overflow-hidden">
          <div className="p-6 border-b border-white/5 bg-white/5 flex items-center gap-3">
            <Shield className="text-teal-400 w-5 h-5" />
            <h2 className="text-lg font-bold text-white">Data Privacy & Security</h2>
          </div>
          <div className="p-6 space-y-4">
            <label className="flex items-center gap-4 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-5 h-5 rounded bg-black/50 border border-white/20 accent-teal-500" />
              <span className="text-slate-300">Allow images to be used for continuous model training (Active Learning)</span>
            </label>
            <label className="flex items-center gap-4 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-5 h-5 rounded bg-black/50 border border-white/20 accent-teal-500" />
              <span className="text-slate-300">Store Classification History in Cold Storage (AWS S3)</span>
            </label>
          </div>
        </div>

      </div>
    </div>
  );
}
