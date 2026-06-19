"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Users, Mail, Phone, MapPin, Briefcase, BrainCircuit } from "lucide-react";

import CandidateProfileModal from "@/components/CandidateProfileModal";

type Candidate = {
  id: string;
  name: string;
  role: string;
  skills: string[];
  experience: number;
  summary: string;
};

export default function CandidatesList() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);

  useEffect(() => {
    const fetchCandidates = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8010/api/candidates");
        if (res.ok) {
          const data = await res.json();
          setCandidates(data.candidates);
        }
      } catch (err) {
        console.error("Failed to fetch candidates", err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchCandidates();
  }, []);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center">
            <Users className="w-8 h-8 text-primary mr-3" />
            Talent Pool
          </h1>
          <p className="text-gray-400 mt-2">View all candidates in your AI intelligence database.</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Total Candidates</p>
          <p className="text-3xl font-bold text-white">{candidates.length}</p>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : candidates.length === 0 ? (
        <div className="glass-card p-12 text-center text-gray-400">
          No candidates found. Upload a resume to add someone!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {candidates.map((candidate, i) => (
            <motion.div 
              key={candidate.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass-card p-6 flex flex-col relative overflow-hidden group hover:border-primary/50 transition-colors"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <BrainCircuit className="w-24 h-24 text-primary" />
              </div>
              
              <div className="flex items-center space-x-4 mb-4 relative z-10">
                <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 p-[2px]">
                   <div className="w-full h-full bg-[#0a0a0f] rounded-full flex items-center justify-center text-xl font-bold text-white">
                     {candidate.name.charAt(0)}
                   </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{candidate.name}</h3>
                  <p className="text-primary font-medium text-sm flex items-center">
                    <Briefcase className="w-3 h-3 mr-1" /> {candidate.role}
                  </p>
                </div>
              </div>

              <div className="space-y-2 mb-6 relative z-10">
                <div className="flex items-center text-sm text-gray-400">
                  <span className="w-24 font-medium text-gray-500">Experience:</span>
                  <span className="text-gray-200">{candidate.experience} years</span>
                </div>
              </div>

              <div className="mb-6 flex-1 relative z-10">
                <p className="text-sm text-gray-400 line-clamp-3 mb-3">
                  {candidate.summary}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {candidate.skills.slice(0, 5).map(skill => (
                    <span key={skill} className="px-2 py-1 bg-white/5 border border-white/10 rounded-md text-xs text-gray-300">
                      {skill}
                    </span>
                  ))}
                  {candidate.skills.length > 5 && (
                    <span className="px-2 py-1 bg-white/5 border border-white/10 rounded-md text-xs text-gray-500">
                      +{candidate.skills.length - 5}
                    </span>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-800/50 flex justify-between relative z-10">
                 <button className="text-sm font-medium text-gray-400 hover:text-white transition-colors flex items-center">
                   <Mail className="w-4 h-4 mr-2" /> Contact
                 </button>
                 <button 
                   onClick={() => setSelectedCandidate(candidate)}
                   className="text-sm font-medium text-primary hover:text-blue-400 transition-colors"
                 >
                   View Full Profile &rarr;
                 </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Profile Modal */}
      {selectedCandidate && (
        <CandidateProfileModal 
          candidate={selectedCandidate}
          isOpen={!!selectedCandidate}
          onClose={() => setSelectedCandidate(null)}
        />
      )}
    </div>
  );
}
