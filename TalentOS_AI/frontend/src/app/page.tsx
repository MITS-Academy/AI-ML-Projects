"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Brain, Users, LineChart } from "lucide-react";
import dynamic from "next/dynamic";

const TalentGalaxy = dynamic(() => import("@/components/TalentGalaxy"), { ssr: false });

export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* 3D Background */}
      <TalentGalaxy />

      {/* Hero Content */}
      <div className="z-10 flex flex-col items-center justify-center text-center px-4 mt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="glass-card px-6 py-2 rounded-full mb-8 inline-flex items-center space-x-2"
        >
          <Brain className="w-4 h-4 text-primary animate-pulse" />
          <span className="text-sm font-medium tracking-wider text-primary uppercase">TalentOS AI</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold max-w-4xl tracking-tight mb-6"
        >
          Hire The Right Talent With <span className="gradient-text">AI</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-gray-400 max-w-2xl mb-12"
        >
          Automatically screen resumes, identify top candidates, analyze skills, and accelerate hiring using enterprise-grade artificial intelligence.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6"
        >
          <Link href="/dashboard" className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-blue-600 text-white rounded-xl font-semibold transition-all shadow-lg shadow-blue-500/25 flex items-center justify-center group">
            Upload Resumes
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link href="/dashboard" className="w-full sm:w-auto px-8 py-4 glass hover:bg-white/10 text-white rounded-xl font-semibold transition-all flex items-center justify-center">
            View Demo
          </Link>
        </motion.div>
      </div>

      {/* Floating UI Elements */}
      <motion.div
        className="absolute left-10 top-40 glass-card p-4 animate-float hidden lg:block"
        style={{ animationDelay: "0s" }}
      >
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
            <Users className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <p className="text-sm text-gray-400">Match Score</p>
            <p className="text-lg font-bold text-white">96%</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="absolute right-20 bottom-40 glass-card p-4 animate-float hidden lg:block"
        style={{ animationDelay: "2s" }}
      >
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
            <LineChart className="w-5 h-5 text-purple-400" />
          </div>
          <div>
            <p className="text-sm text-gray-400">Time to Hire</p>
            <p className="text-lg font-bold text-white">-45%</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="absolute left-1/4 bottom-20 glass-card p-4 animate-float hidden lg:block"
        style={{ animationDelay: "4s" }}
      >
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
            <Brain className="w-5 h-5 text-green-400" />
          </div>
          <div>
            <p className="text-sm text-gray-400">AI Evaluation</p>
            <p className="text-lg font-bold text-green-400">Strongly Recommended</p>
          </div>
        </div>
      </motion.div>
    </main>
  );
}
