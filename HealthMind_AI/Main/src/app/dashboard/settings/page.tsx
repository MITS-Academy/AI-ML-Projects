"use client";

import { User, Shield, Bell, Key, Smartphone, UploadCloud } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Platform Settings</h1>
          <p className="text-gray-400 mt-1">Manage your account, privacy, and connected health integrations.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Settings Navigation Sidebar */}
        <div className="space-y-2">
          {[
            { icon: User, label: "Account Profile", active: true },
            { icon: Shield, label: "Security & Privacy", active: false },
            { icon: Bell, label: "Notifications", active: false },
            { icon: Smartphone, label: "Connected Devices", active: false },
            { icon: UploadCloud, label: "Data Export", active: false },
            { icon: Key, label: "API Access", active: false },
          ].map((item, i) => (
            <button 
              key={i} 
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-medium ${
                item.active ? "bg-primary/20 text-primary border border-primary/30" : "text-gray-400 hover:text-white hover:bg-white/5 border border-transparent"
              }`}
            >
              <item.icon className="w-5 h-5" /> {item.label}
            </button>
          ))}
        </div>

        {/* Settings Content Area */}
        <div className="lg:col-span-3 space-y-6">
          <div className="glass-card p-8">
            <h2 className="text-xl font-bold text-white mb-6">Profile Information</h2>
            
            <div className="flex items-center gap-6 mb-8">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-secondary p-1">
                <div className="w-full h-full bg-background rounded-full flex items-center justify-center text-2xl font-bold text-white">
                  JD
                </div>
              </div>
              <div>
                <button className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm font-bold transition-colors mb-2">Change Avatar</button>
                <p className="text-xs text-gray-500">JPG, GIF or PNG. Max size of 800K</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">First Name</label>
                <input type="text" defaultValue="John" className="w-full bg-black/50 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-primary/50 transition-all" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Last Name</label>
                <input type="text" defaultValue="Doe" className="w-full bg-black/50 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-primary/50 transition-all" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                <input type="email" defaultValue="john.doe@example.com" className="w-full bg-black/50 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-primary/50 transition-all" />
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex justify-end gap-4">
              <button className="px-6 py-2 bg-transparent text-white rounded-lg font-bold hover:bg-white/5 transition-colors">Cancel</button>
              <button className="px-6 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg font-bold transition-all shadow-lg shadow-primary/20">Save Changes</button>
            </div>
          </div>

          <div className="glass-card p-8 border-accent/20">
            <h2 className="text-xl font-bold text-white mb-2">Danger Zone</h2>
            <p className="text-sm text-gray-400 mb-6">Permanently delete your account and all associated medical health data.</p>
            <button className="px-4 py-2 bg-accent/10 text-accent border border-accent/20 rounded-lg text-sm font-bold hover:bg-accent/20 transition-colors">
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
