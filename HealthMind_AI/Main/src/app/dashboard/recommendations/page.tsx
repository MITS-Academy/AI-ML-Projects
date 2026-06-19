"use client";

import { motion } from "framer-motion";
import { Apple, Activity, Moon, Droplets, Zap, ShieldAlert, CheckCircle } from "lucide-react";

export default function RecommendationsPage() {
  const recommendations = [
    {
      category: "Nutrition",
      icon: Apple,
      color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
      title: "Optimize Vitamin D Intake",
      status: "Active",
      reason: "Based on your recent report showing Vitamin D at 24 ng/mL (Borderline Low).",
      actions: [
        "Include salmon or fortified foods in your diet 2x/week.",
        "Consider a 2000 IU daily Vitamin D3 supplement.",
        "Get 15-20 minutes of midday sun exposure."
      ]
    },
    {
      category: "Exercise",
      icon: Activity,
      color: "text-primary bg-primary/10 border-primary/20",
      title: "Zone 2 Cardio Protocol",
      status: "Action Required",
      reason: "Recommended to lower LDL Cholesterol (currently 145 mg/dL).",
      actions: [
        "Aim for 150 minutes of moderate-intensity cardio per week.",
        "Activities: Brisk walking, cycling, or light jogging.",
        "Keep heart rate between 110-130 bpm."
      ]
    },
    {
      category: "Lifestyle",
      icon: Moon,
      color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
      title: "Sleep Optimization",
      status: "On Track",
      reason: "To improve resting heart rate and metabolic recovery.",
      actions: [
        "Maintain a consistent sleep schedule (10:30 PM - 6:30 AM).",
        "Avoid screens 1 hour before bed.",
        "Keep bedroom temperature cool (65-68°F)."
      ]
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">AI Health Recommendations</h1>
          <p className="text-gray-400 mt-1">Personalized action plans generated from your latest medical reports.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="glass-card p-6 border-white/5 flex items-center gap-4">
          <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-400"><CheckCircle className="w-6 h-6" /></div>
          <div>
            <p className="text-sm text-gray-400">Goals Completed</p>
            <p className="text-2xl font-bold text-white">12</p>
          </div>
        </div>
        <div className="glass-card p-6 border-white/5 flex items-center gap-4">
          <div className="p-3 bg-amber-500/10 rounded-xl text-amber-400"><Zap className="w-6 h-6" /></div>
          <div>
            <p className="text-sm text-gray-400">Active Plans</p>
            <p className="text-2xl font-bold text-white">3</p>
          </div>
        </div>
        <div className="glass-card p-6 border-white/5 flex items-center gap-4">
          <div className="p-3 bg-accent/10 rounded-xl text-accent"><ShieldAlert className="w-6 h-6" /></div>
          <div>
            <p className="text-sm text-gray-400">Critical Alerts</p>
            <p className="text-2xl font-bold text-white">0</p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {recommendations.map((rec, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`glass-card p-6 border ${rec.color.split(" ")[2]}`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${rec.color.split(" ").slice(0, 2).join(" ")}`}>
                  <rec.icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{rec.title}</h3>
                  <p className="text-sm font-medium text-gray-400">{rec.category}</p>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                rec.status === "On Track" ? "bg-emerald-500/20 text-emerald-400" : 
                rec.status === "Action Required" ? "bg-accent/20 text-accent" : "bg-primary/20 text-primary"
              }`}>
                {rec.status}
              </span>
            </div>

            <div className="bg-black/30 rounded-xl p-4 mb-4 border border-white/5">
              <p className="text-sm text-gray-300"><span className="text-primary font-bold">AI Insight:</span> {rec.reason}</p>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-bold text-white">Action Items:</h4>
              {rec.actions.map((action, j) => (
                <div key={j} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded border border-white/20 flex-shrink-0 flex items-center justify-center cursor-pointer hover:border-primary hover:bg-primary/20 transition-all"></div>
                  <p className="text-sm text-gray-400">{action}</p>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
