"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Settings, User, Bell, Shield, Palette, Brain, Database, 
  Globe, Moon, Sun, Check, ChevronRight, Save, ToggleLeft, ToggleRight
} from "lucide-react";

type ToggleProps = { enabled: boolean; onToggle: () => void };
const Toggle = ({ enabled, onToggle }: ToggleProps) => (
  <button onClick={onToggle} className="relative">
    {enabled 
      ? <ToggleRight className="w-10 h-6 text-primary" /> 
      : <ToggleLeft className="w-10 h-6 text-gray-600" />
    }
  </button>
);

export default function SettingsPage() {
  const [darkMode, setDarkMode] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [aiAutoScreen, setAiAutoScreen] = useState(true);
  const [slackIntegration, setSlackIntegration] = useState(false);
  const [matchThreshold, setMatchThreshold] = useState(60);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center">
            <Settings className="w-8 h-8 text-primary mr-3" />
            Platform Settings
          </h1>
          <p className="text-gray-400 mt-2">Configure your AI models, notifications, and account preferences.</p>
        </div>
        <button 
          onClick={handleSave}
          className={`px-6 py-3 rounded-xl font-bold flex items-center transition-all shadow-lg ${
            saved 
              ? "bg-green-500 text-white shadow-green-500/25" 
              : "bg-primary hover:bg-blue-600 text-white shadow-primary/25"
          }`}
        >
          {saved ? <><Check className="w-5 h-5 mr-2" /> Saved!</> : <><Save className="w-5 h-5 mr-2" /> Save Changes</>}
        </button>
      </div>

      {/* Profile Section */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-8">
        <h2 className="text-xl font-bold text-white mb-6 flex items-center">
          <User className="w-5 h-5 mr-2 text-primary" /> Account Profile
        </h2>
        <div className="flex items-center gap-6 mb-8">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-blue-600 to-primary p-[2px] shadow-lg shadow-primary/20">
            <div className="w-full h-full bg-[#0a0a0f] rounded-xl flex items-center justify-center">
              <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-primary">HR</span>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">HR Admin</h3>
            <p className="text-sm text-gray-400">admin@talentos.ai</p>
            <p className="text-xs text-primary mt-1 font-medium">Enterprise Plan</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-sm font-medium text-gray-400 mb-2 block">Full Name</label>
            <input 
              type="text" 
              defaultValue="HR Admin" 
              className="w-full bg-black/30 border border-gray-700 rounded-xl px-4 py-3 text-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-400 mb-2 block">Email Address</label>
            <input 
              type="email" 
              defaultValue="admin@talentos.ai" 
              className="w-full bg-black/30 border border-gray-700 rounded-xl px-4 py-3 text-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-400 mb-2 block">Organization</label>
            <input 
              type="text" 
              defaultValue="TalentOS Inc." 
              className="w-full bg-black/30 border border-gray-700 rounded-xl px-4 py-3 text-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-400 mb-2 block">Role</label>
            <select className="w-full bg-black/30 border border-gray-700 rounded-xl px-4 py-3 text-gray-200 focus:outline-none focus:border-primary cursor-pointer appearance-none">
              <option>Head of Recruitment</option>
              <option>HR Manager</option>
              <option>Talent Acquisition</option>
              <option>Engineering Manager</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* AI Configuration */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-8">
        <h2 className="text-xl font-bold text-white mb-6 flex items-center">
          <Brain className="w-5 h-5 mr-2 text-primary" /> AI Engine Configuration
        </h2>
        <div className="space-y-6">
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-gray-800">
            <div>
              <p className="font-medium text-white">Automatic AI Screening</p>
              <p className="text-sm text-gray-400 mt-1">Automatically score and rank candidates as resumes are uploaded.</p>
            </div>
            <Toggle enabled={aiAutoScreen} onToggle={() => setAiAutoScreen(!aiAutoScreen)} />
          </div>

          <div className="p-4 bg-white/5 rounded-xl border border-gray-800">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="font-medium text-white">Match Score Threshold</p>
                <p className="text-sm text-gray-400 mt-1">Minimum AI match score to flag a candidate as "Recommended".</p>
              </div>
              <span className="text-2xl font-bold text-primary">{matchThreshold}%</span>
            </div>
            <input 
              type="range" 
              min="20" 
              max="95" 
              value={matchThreshold}
              onChange={(e) => setMatchThreshold(Number(e.target.value))}
              className="w-full h-2 bg-gray-700 rounded-full appearance-none cursor-pointer accent-primary"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-2">
              <span>20% (Lenient)</span>
              <span>95% (Strict)</span>
            </div>
          </div>

          <div className="p-4 bg-white/5 rounded-xl border border-gray-800">
            <p className="font-medium text-white mb-3">ML Model Selection</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                { name: "TF-IDF + Cosine", desc: "Fast, lightweight", active: true },
                { name: "BERT Embeddings", desc: "High accuracy", active: false },
                { name: "GPT-4 Semantic", desc: "Premium tier", active: false },
              ].map((model) => (
                <div 
                  key={model.name}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    model.active 
                      ? "border-primary bg-primary/10 shadow-lg shadow-primary/10" 
                      : "border-gray-700 bg-black/20 hover:border-gray-600"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className={`font-bold text-sm ${model.active ? "text-primary" : "text-gray-300"}`}>{model.name}</p>
                    {model.active && <Check className="w-4 h-4 text-primary" />}
                  </div>
                  <p className="text-xs text-gray-500">{model.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Notifications */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-8">
        <h2 className="text-xl font-bold text-white mb-6 flex items-center">
          <Bell className="w-5 h-5 mr-2 text-primary" /> Notifications
        </h2>
        <div className="space-y-4">
          {[
            { label: "Email Notifications", desc: "Get notified when AI completes a candidate screening.", enabled: emailNotifications, toggle: () => setEmailNotifications(!emailNotifications) },
            { label: "Slack Integration", desc: "Post AI match results directly to your Slack channel.", enabled: slackIntegration, toggle: () => setSlackIntegration(!slackIntegration) },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-gray-800">
              <div>
                <p className="font-medium text-white">{item.label}</p>
                <p className="text-sm text-gray-400 mt-1">{item.desc}</p>
              </div>
              <Toggle enabled={item.enabled} onToggle={item.toggle} />
            </div>
          ))}
        </div>
      </motion.div>

      {/* Appearance */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-8">
        <h2 className="text-xl font-bold text-white mb-6 flex items-center">
          <Palette className="w-5 h-5 mr-2 text-primary" /> Appearance
        </h2>
        <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-gray-800">
          <div className="flex items-center gap-3">
            {darkMode ? <Moon className="w-5 h-5 text-primary" /> : <Sun className="w-5 h-5 text-amber-400" />}
            <div>
              <p className="font-medium text-white">Dark Mode</p>
              <p className="text-sm text-gray-400 mt-1">Toggle between dark and light themes.</p>
            </div>
          </div>
          <Toggle enabled={darkMode} onToggle={() => setDarkMode(!darkMode)} />
        </div>
      </motion.div>

      {/* Security */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-8">
        <h2 className="text-xl font-bold text-white mb-6 flex items-center">
          <Shield className="w-5 h-5 mr-2 text-primary" /> Security & Privacy
        </h2>
        <div className="space-y-4">
          <button className="w-full flex items-center justify-between p-4 bg-white/5 rounded-xl border border-gray-800 hover:bg-white/10 transition-colors group">
            <div className="text-left">
              <p className="font-medium text-white">Change Password</p>
              <p className="text-sm text-gray-400 mt-1">Update your account password.</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-500 group-hover:text-primary transition-colors" />
          </button>
          <button className="w-full flex items-center justify-between p-4 bg-white/5 rounded-xl border border-gray-800 hover:bg-white/10 transition-colors group">
            <div className="text-left">
              <p className="font-medium text-white">Two-Factor Authentication</p>
              <p className="text-sm text-gray-400 mt-1">Add an extra layer of security to your account.</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-500 group-hover:text-primary transition-colors" />
          </button>
          <button className="w-full flex items-center justify-between p-4 bg-white/5 rounded-xl border border-gray-800 hover:bg-white/10 transition-colors group">
            <div className="text-left">
              <p className="font-medium text-white">Data Export (GDPR)</p>
              <p className="text-sm text-gray-400 mt-1">Download all your platform data in JSON format.</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-500 group-hover:text-primary transition-colors" />
          </button>
        </div>
      </motion.div>

      {/* Danger Zone */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="glass-card p-8 border-red-500/20">
        <h2 className="text-xl font-bold text-red-400 mb-4">Danger Zone</h2>
        <p className="text-sm text-gray-400 mb-4">These actions are irreversible. Please proceed with caution.</p>
        <div className="flex gap-4">
          <button className="px-5 py-2.5 bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl text-sm font-bold hover:bg-red-500/20 transition-colors">
            Reset All AI Data
          </button>
          <button className="px-5 py-2.5 bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl text-sm font-bold hover:bg-red-500/20 transition-colors">
            Delete Account
          </button>
        </div>
      </motion.div>
    </div>
  );
}
