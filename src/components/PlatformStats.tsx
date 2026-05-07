"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Code2, 
  Trophy, 
  Star, 
  GitBranch, 
  Activity,
  ExternalLink
} from "lucide-react";

// Custom SVG Icons for Brands (Since Lucide removed them in latest versions)
const GithubIcon = ({ size = 24, className = "" }) => (
  <svg 
    width={size} height={size} viewBox="0 0 24 24" fill="none" 
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" 
    className={className}
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

const LinkedinIcon = ({ size = 24, className = "" }) => (
  <svg 
    width={size} height={size} viewBox="0 0 24 24" fill="none" 
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" 
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

// YOUR ACTUAL HANDLES
const USERNAMES = {
  leetcode: "anurag-11",
  github: "Anuragpraj",
  linkedin: "anuragkprajapati"
};

export default function PlatformStats() {
  const [stats, setStats] = useState({
    leetcode: { 
      solved: 0, total: 3300, 
      easy: 0, medium: 0, hard: 0,
      easyTotal: 800, mediumTotal: 1600, hardTotal: 700,
      rank: "Top 10%", acceptance: "0%",
      recentSubmissions: []
    },
    loading: true,
  });

  useEffect(() => {
    async function fetchStats() {
      const safeFetch = async (url: string) => {
        try {
          const res = await fetch(url);
          if (!res.ok) return null;
          const text = await res.text();
          try { return JSON.parse(text); } catch { return null; }
        } catch { return null; }
      };

      const lcData = await safeFetch(`https://leetcode-api-faisalshohag.vercel.app/${USERNAMES.leetcode}`);
      if (lcData) {
        setStats(prev => ({
          ...prev,
          leetcode: {
            solved: lcData.totalSolved || 0,
            total: lcData.totalQuestions || 3300,
            easy: lcData.easySolved || 0,
            medium: lcData.mediumSolved || 0,
            hard: lcData.hardSolved || 0,
            easyTotal: lcData.totalEasy || 800,
            mediumTotal: lcData.totalMedium || 1600,
            hardTotal: lcData.totalHard || 700,
            rank: lcData.ranking ? `#${lcData.ranking.toLocaleString()}` : "Top 10%",
            acceptance: lcData.acceptanceRate ? `${lcData.acceptanceRate}%` : "65%",
            recentSubmissions: lcData.recentSubmissions || []
          }
        }));
      }
      setStats(prev => ({ ...prev, loading: false }));
    }
    fetchStats();
  }, []);

  return (
    <section className="bg-[#0a0a0a] py-32 px-6 md:px-20 text-white overflow-hidden relative z-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <p className="text-sm uppercase tracking-[0.2em] text-white/30 font-medium mb-3">Competitive Programming</p>
          <h2 className="text-4xl md:text-5xl font-light tracking-tight text-white mb-6">
            Problem Solving <span className="font-medium text-white">Mastery</span>
          </h2>
          <p className="text-white/50 max-w-2xl text-lg font-light leading-relaxed">
            A real-time synchronization with LeetCode API, showcasing technical proficiency through complex algorithmic challenges and community contributions.
          </p>
        </div>

        <div className="flex justify-start">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="group relative bg-white/[0.02] border border-white/5 rounded-[2.5rem] p-8 md:p-12 overflow-hidden hover:border-white/20 transition-all duration-700 w-full"
          >
            {/* Background Glow */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/5 blur-[100px] rounded-full group-hover:bg-white/10 transition-colors duration-700" />
            
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-12">
              
              {/* PANEL 1: PROFILE & CORE */}
              <div className="lg:col-span-1 space-y-10">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-3xl bg-white/10 flex items-center justify-center text-white border border-white/20">
                    <Trophy size={32} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-medium tracking-tight text-white">LeetCode</h3>
                    <p className="text-white/60 text-sm font-light">@{USERNAMES.leetcode}</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-white/[0.03] border border-white/5 p-6 rounded-3xl">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 mb-3">Global Ranking</p>
                    <p className="text-3xl font-medium tracking-tighter text-white">
                      {stats.loading ? "..." : stats.leetcode.rank}
                    </p>
                  </div>
                  
                  <div className="p-6 bg-white/[0.03] border border-white/5 rounded-3xl">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 mb-3">Acceptance Rate</p>
                    <p className="text-2xl font-medium text-white">{stats.leetcode.acceptance}</p>
                  </div>
                </div>
              </div>

              {/* PANEL 2: MASTERY PROGRESS */}
              <div className="lg:col-span-2 bg-white/[0.03] border border-white/5 p-8 md:p-10 rounded-[2.5rem] flex flex-col justify-between">
                <div>
                  <h4 className="text-lg font-medium mb-10 flex items-center gap-3">
                    <Code2 size={20} className="text-white/60" />
                    Algorithmic Proficiency
                  </h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {/* EASY */}
                    <div className="space-y-4">
                      <div className="flex justify-between items-end">
                        <span className="text-[10px] uppercase tracking-widest font-bold text-green-500/80">Easy</span>
                        <span className="text-xs font-medium text-white/60">{stats.leetcode.easy}/{stats.leetcode.easyTotal}</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${(stats.leetcode.easy / stats.leetcode.easyTotal) * 100}%` }}
                          className="h-full bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.3)]" 
                        />
                      </div>
                    </div>

                    {/* MEDIUM */}
                    <div className="space-y-4">
                      <div className="flex justify-between items-end">
                        <span className="text-[10px] uppercase tracking-widest font-bold text-[#FFA116]/80">Medium</span>
                        <span className="text-xs font-medium text-white/60">{stats.leetcode.medium}/{stats.leetcode.mediumTotal}</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${(stats.leetcode.medium / stats.leetcode.mediumTotal) * 100}%` }}
                          className="h-full bg-[#FFA116] shadow-[0_0_15px_rgba(255,161,22,0.3)]" 
                        />
                      </div>
                    </div>

                    {/* HARD */}
                    <div className="space-y-4">
                      <div className="flex justify-between items-end">
                        <span className="text-[10px] uppercase tracking-widest font-bold text-red-500/80">Hard</span>
                        <span className="text-xs font-medium text-white/60">{stats.leetcode.hard}/{stats.leetcode.hardTotal}</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${(stats.leetcode.hard / stats.leetcode.hardTotal) * 100}%` }}
                          className="h-full bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.3)]" 
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-8 pt-8 border-t border-white/5">
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-widest text-white/30 mb-1">Total Solved</span>
                    <span className="text-3xl font-medium tracking-tighter">{stats.leetcode.solved} <span className="text-white/20 text-xl font-light">/ {stats.leetcode.total}</span></span>
                  </div>
                  <a 
                    href={`https://leetcode.com/${USERNAMES.leetcode}`} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-white text-[#0a0a0a] text-sm font-bold hover:bg-white hover:scale-[1.02] transition-all duration-300 group/btn"
                  >
                    View Official Profile
                    <ExternalLink size={16} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
