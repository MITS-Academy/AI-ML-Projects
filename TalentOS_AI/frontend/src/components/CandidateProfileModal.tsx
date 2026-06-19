"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Phone, MapPin, Briefcase, FileText, CheckCircle, Brain, Calendar, Star } from "lucide-react";

interface Candidate {
  id: string;
  name: string;
  role: string;
  skills: string[];
  summary: string;
  location?: string;
  experience?: string;
  email?: string;
}

interface Props {
  candidate: Candidate;
  isOpen: boolean;
  onClose: () => void;
}

export default function CandidateProfileModal({ candidate, isOpen, onClose }: Props) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl max-h-[90vh] glass-card rounded-2xl border border-gray-800 shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="p-8 border-b border-gray-800 bg-white/5 relative overflow-hidden">
            {/* Background decorative glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3"></div>
            
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors z-10"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex items-start space-x-6 relative z-10">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-blue-600 to-primary p-[2px] shadow-lg shadow-primary/20">
                <div className="w-full h-full bg-[#0a0a0f] rounded-xl flex items-center justify-center">
                  <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-primary">
                    {candidate.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
              </div>
              
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-1">
                  <h2 className="text-3xl font-bold text-white">{candidate.name}</h2>
                  <span className="px-3 py-1 bg-green-500/10 text-green-400 border border-green-500/20 rounded-full text-xs font-bold flex items-center">
                    <CheckCircle className="w-3 h-3 mr-1" /> Open to Work
                  </span>
                </div>
                <p className="text-xl text-gray-300 font-medium mb-4">{candidate.role}</p>
                
                <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1.5 text-gray-500" />
                    {candidate.location || "San Francisco, CA"}
                  </div>
                  <div className="flex items-center">
                    <Briefcase className="w-4 h-4 mr-1.5 text-gray-500" />
                    {candidate.experience || "5+ Years Exp"}
                  </div>
                  <div className="flex items-center">
                    <Mail className="w-4 h-4 mr-1.5 text-gray-500" />
                    {candidate.email || `${candidate.name.split(' ')[0].toLowerCase()}@example.com`}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Body Content */}
          <div className="p-8 overflow-y-auto flex-1 bg-black/20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Left Column - Details */}
              <div className="md:col-span-2 space-y-8">
                <section>
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                    <FileText className="w-5 h-5 mr-2 text-primary" />
                    Executive Summary
                  </h3>
                  <div className="bg-white/5 border border-gray-800 rounded-xl p-5 text-gray-300 leading-relaxed text-sm">
                    {candidate.summary}
                  </div>
                </section>

                <section>
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                    <Calendar className="w-5 h-5 mr-2 text-primary" />
                    Experience Timeline
                  </h3>
                  <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-800 before:to-transparent">
                    {/* Mock Experience Item 1 */}
                    <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-gray-900 group-[.is-active]:bg-primary text-gray-500 group-[.is-active]:text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                        <Briefcase className="w-4 h-4" />
                      </div>
                      <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white/5 border border-gray-800 p-4 rounded-xl">
                        <div className="flex items-center justify-between space-x-2 mb-1">
                          <div className="font-bold text-white text-sm">Senior Developer</div>
                          <time className="text-xs font-medium text-primary">2021 - Present</time>
                        </div>
                        <div className="text-xs text-gray-400">TechCorp Inc.</div>
                      </div>
                    </div>
                    {/* Mock Experience Item 2 */}
                    <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-800 bg-gray-900 text-gray-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                        <Briefcase className="w-4 h-4" />
                      </div>
                      <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white/5 border border-gray-800 p-4 rounded-xl">
                        <div className="flex items-center justify-between space-x-2 mb-1">
                          <div className="font-bold text-white text-sm">Frontend Engineer</div>
                          <time className="text-xs font-medium text-gray-500">2018 - 2021</time>
                        </div>
                        <div className="text-xs text-gray-400">StartupHub</div>
                      </div>
                    </div>
                  </div>
                </section>
              </div>

              {/* Right Column - Skills & AI */}
              <div className="space-y-8">
                <section>
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                    <Star className="w-5 h-5 mr-2 text-primary" />
                    Top Skills
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {candidate.skills.map((skill, idx) => (
                      <span 
                        key={idx}
                        className="px-3 py-1.5 bg-white/5 border border-gray-700 rounded-lg text-sm font-medium text-gray-200 hover:bg-white/10 hover:border-primary/50 transition-colors cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </section>

                <section className="bg-primary/5 border border-primary/20 rounded-xl p-5">
                  <h3 className="text-md font-bold text-white mb-3 flex items-center">
                    <Brain className="w-5 h-5 mr-2 text-primary" />
                    AI Insights
                  </h3>
                  <ul className="space-y-3 text-sm text-gray-300">
                    <li className="flex items-start">
                      <CheckCircle className="w-4 h-4 text-green-400 mr-2 shrink-0 mt-0.5" />
                      Highly proficient in modern web frameworks based on project history.
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-4 h-4 text-green-400 mr-2 shrink-0 mt-0.5" />
                      Strong leadership indicators detected in summary semantics.
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-4 h-4 text-green-400 mr-2 shrink-0 mt-0.5" />
                      Excellent fit for senior and lead architectural roles.
                    </li>
                  </ul>
                </section>
              </div>

            </div>
          </div>

          {/* Footer Actions */}
          <div className="p-6 border-t border-gray-800 bg-[#0a0a0f] flex justify-end space-x-4">
            <button 
              onClick={onClose}
              className="px-6 py-2.5 text-gray-400 hover:text-white font-medium transition-colors"
            >
              Close
            </button>
            <button className="bg-white/10 hover:bg-white/20 border border-gray-700 text-white px-6 py-2.5 rounded-xl font-bold transition-all flex items-center">
              <Mail className="w-4 h-4 mr-2" />
              Contact Candidate
            </button>
            <button className="bg-primary hover:bg-blue-600 text-white px-6 py-2.5 rounded-xl font-bold transition-all flex items-center shadow-lg shadow-primary/25">
              <Brain className="w-4 h-4 mr-2" />
              Match with Job
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
