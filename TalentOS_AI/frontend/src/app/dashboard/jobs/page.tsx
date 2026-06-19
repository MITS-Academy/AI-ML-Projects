"use client";

import { motion } from "framer-motion";
import { Briefcase, MapPin, Users, Clock, Plus, Search, MoreVertical, Sparkles } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const mockJobs = [
  {
    id: 1,
    title: "Senior React Engineer",
    department: "Engineering",
    location: "Remote (US)",
    type: "Full-time",
    postedAt: "2 days ago",
    activeCandidates: 14,
    status: "Active",
    jdPreview: "We are looking for a Senior React Engineer with 5+ years of experience building scalable frontend architectures. Strong knowledge of Next.js, TypeScript, and state management required..."
  },
  {
    id: 2,
    title: "Product Designer",
    department: "Design",
    location: "New York, NY",
    type: "Full-time",
    postedAt: "5 days ago",
    activeCandidates: 8,
    status: "Active",
    jdPreview: "Seeking a creative Product Designer to lead user experience for our core SaaS product. Must have strong portfolio demonstrating systems thinking and Figma mastery..."
  },
  {
    id: 3,
    title: "Machine Learning Engineer",
    department: "AI Research",
    location: "San Francisco, CA",
    type: "Contract",
    postedAt: "1 week ago",
    activeCandidates: 22,
    status: "Closing Soon",
    jdPreview: "Join our AI team to build the next generation of LLM-powered recruitment tools. Requires deep expertise in PyTorch, transformers, and deployment at scale..."
  }
];

export default function JobsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center">
            <Briefcase className="w-8 h-8 text-primary mr-3" />
            Job Postings
          </h1>
          <p className="text-gray-400 mt-2">Manage active roles and find the perfect AI-matched candidates.</p>
        </div>
        
        <button className="bg-primary hover:bg-blue-600 text-white px-6 py-3 rounded-xl font-bold transition-all flex items-center shadow-lg shadow-primary/25">
          <Plus className="w-5 h-5 mr-2" />
          Create New Job
        </button>
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search jobs by title, department, or keywords..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-black/20 border border-gray-800 rounded-xl pl-12 pr-4 py-3 text-gray-200 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
          />
        </div>
        <select className="bg-black/20 border border-gray-800 rounded-xl px-4 py-3 text-gray-300 focus:outline-none focus:border-primary/50 cursor-pointer appearance-none">
          <option>All Departments</option>
          <option>Engineering</option>
          <option>Design</option>
          <option>AI Research</option>
        </select>
      </div>

      {/* Job Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {mockJobs.map((job, index) => (
          <motion.div
            key={job.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-card p-6 flex flex-col h-full border border-gray-800/60 hover:border-primary/30 transition-all group"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{job.title}</h3>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                    job.status === 'Active' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                  }`}>
                    {job.status}
                  </span>
                </div>
                <p className="text-sm font-medium text-primary/80">{job.department}</p>
              </div>
              <button className="p-2 text-gray-500 hover:text-white rounded-lg hover:bg-white/5 transition-colors">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-gray-400 line-clamp-2 mb-6 flex-1">
              {job.jdPreview}
            </p>

            <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-6">
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-1.5" /> {job.location}
              </div>
              <div className="flex items-center">
                <Briefcase className="w-4 h-4 mr-1.5" /> {job.type}
              </div>
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-1.5" /> {job.postedAt}
              </div>
            </div>

            <div className="pt-4 border-t border-gray-800 flex items-center justify-between mt-auto">
              <div className="flex items-center text-sm font-medium">
                <Users className="w-4 h-4 mr-2 text-gray-400" />
                <span className="text-white">{job.activeCandidates}</span>
                <span className="text-gray-500 ml-1">candidates</span>
              </div>
              
              <Link href={`/dashboard/matching?jd=${encodeURIComponent(job.jdPreview)}`}>
                <button className="bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 px-4 py-2 rounded-lg text-sm font-bold flex items-center transition-colors">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Find Matches
                </button>
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
