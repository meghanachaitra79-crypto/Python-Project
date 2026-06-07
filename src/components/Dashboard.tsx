import { useState, useEffect } from "react";
import { ROADMAP_DATA } from "../data";
import { UserProfile } from "../types";

interface DashboardProps {
  onNavigateToTab: (tab: string) => void;
  userProfile: UserProfile;
}

export default function Dashboard({ onNavigateToTab, userProfile }: DashboardProps) {
  const [countdown, setCountdown] = useState({ hours: 14, mins: 32, secs: 45 });

  // Real-time updating countdown timer for simulated upcoming mock test
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev.secs > 0) {
          return { ...prev, secs: prev.secs - 1 };
        } else if (prev.mins > 0) {
          return { ...prev, mins: prev.mins - 1, secs: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, mins: 59, secs: 59 };
        } else {
          return { hours: 24, mins: 0, secs: 0 }; // Loop simulation
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const stats = [
    { id: "stat-coding", title: "Coding Skills", value: "Level 4", sub: "82th percentile", icon: "code" },
    { id: "stat-aptitude", title: "Quantitative Aptitude", value: "Level 5", sub: "91st percentile", icon: "analytics" },
    { id: "stat-comm", title: "Communication Index", value: "Level 4", sub: "90% feedback rating", icon: "record_voice_over" },
  ];

  return (
    <div id="dashboard-tab-root" className="flex flex-col gap-8 pb-12 text-left font-sans">
      
      {/* Welcome Banner Banner */}
      <div 
        id="dashboard-welcome-banner"
        className="relative overflow-hidden border border-white/10 bg-[#121212] p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
      >
        <div className="absolute top-0 right-0 w-80 h-full bg-gradient-to-l from-[#C5A059]/5 to-transparent pointer-events-none" />
        
        <div className="space-y-3 relative z-10">
          <span className="bg-[#C5A059]/10 text-[#C5A059] text-[9px] font-mono font-bold tracking-[0.2em] px-3 py-1 border border-[#C5A059]/20 uppercase">
            Active Placement Journey
          </span>
          <h2 className="font-serif font-light text-3xl text-[#E0E0E0] tracking-wide italic">
            Welcome back, <span className="not-italic font-bold text-white">{userProfile.name}</span>
          </h2>
          <p className="text-white/50 text-sm max-w-xl font-light">
            You are currently on Track #4 of the elite {userProfile.targetCompany} {userProfile.targetRole || "Software Engineering"} syllabus. Your estimated career readiness score remains highly competitive.
          </p>
        </div>

        <button
          id="dashboard-banner-cta-btn"
          onClick={() => onNavigateToTab("interviews")}
          className="px-8 py-4 bg-[#C5A059] hover:bg-[#B38F4D] text-black font-mono font-bold text-[11px] uppercase tracking-[0.2em] transition-colors shrink-0 flex items-center gap-2 relative z-10"
        >
          Resume Mock Prep
          <span className="material-symbols-outlined text-[16px]">play_arrow</span>
        </button>
      </div>

      {/* Main Grid: Info columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left column (Readiness dial and skills cards) */}
        <div id="dashboard-left-column" className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Readiness dial card */}
          <div className="bg-[#121212] border border-white/10 p-6 flex flex-col md:flex-row items-center gap-8">
            {/* Visual Dial */}
            <div className="relative shrink-0 flex items-center justify-center">
              <svg className="w-36 h-36">
                {/* Background Ring */}
                <circle
                  cx="72"
                  cy="72"
                  r="62"
                  className="stroke-white/5"
                  strokeWidth="6"
                  fill="transparent"
                />
                {/* Active Progress */}
                <circle
                  cx="72"
                  cy="72"
                  r="62"
                  className="stroke-[#C5A059] transition-all duration-1000 ease-out"
                  strokeWidth="6"
                  fill="transparent"
                  strokeDasharray={2 * Math.PI * 62}
                  strokeDashoffset={(2 * Math.PI * 62) * (1 - 0.8)} // 80% readiness
                  strokeLinecap="square"
                  transform="rotate(-90 72 72)"
                />
              </svg>
              <div className="absolute text-center">
                <span className="font-serif font-light text-3xl text-white italic">80%</span>
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#C5A059] mt-0.5 font-bold">READY</p>
              </div>
            </div>

            <div className="space-y-4 text-center md:text-left flex-1">
              <div>
                <span className="text-[9px] font-mono text-[#C5A059] tracking-[0.3em] uppercase block mb-1">SCORE METRICS</span>
                <h3 className="font-serif font-light text-lg text-white italic">Competitive Readiness Index</h3>
                <p className="text-white/40 text-xs mt-1.5 font-light leading-relaxed">
                  Evaluated real-time across algorithmic competence, distributed latency limits, system scalability parameters, and STAR vocal articulation vectors.
                </p>
              </div>
              <div className="flex justify-center md:justify-start gap-4">
                <div className="bg-black border border-white/10 px-5 py-3 text-center">
                  <p className="text-[9px] font-mono text-white/40 uppercase tracking-widest">Coding Level</p>
                  <p className="font-serif font-light italic text-sm text-[#C5A059] mt-1">ADVANCED IV</p>
                </div>
                <div className="bg-black border border-white/10 px-5 py-3 text-center">
                  <p className="text-[9px] font-mono text-white/40 uppercase tracking-widest">Task Sched</p>
                  <p className="font-serif font-light italic text-sm text-[#E0E0E0] mt-1">14 / 20 COMPILED</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick stats grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {stats.map((stat) => (
              <div key={stat.id} className="bg-[#121212] border border-white/10 p-5 flex flex-col justify-between hover:border-[#C5A059]/30 transition-all">
                <div className="flex justify-between items-start mb-6">
                  <span className="font-serif text-sm italic text-white/70">{stat.title}</span>
                  <div className="w-8 h-8 bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/20 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[16px]">{stat.icon}</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-mono text-lg font-bold text-white tracking-tight">{stat.value}</h4>
                  <p className="font-mono text-[9px] uppercase tracking-wider text-[#C5A059] mt-1">{stat.sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Placement trends Bar Graph representation */}
          <div className="bg-[#121212] border border-white/10 p-6 text-left">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <div>
                <span className="text-[9px] font-mono text-[#C5A059] tracking-[0.3em] uppercase block mb-1">MARKET STUDY</span>
                <h4 className="font-serif font-light text-base text-white">Interactive Referrals Flow (Fall 2026)</h4>
                <p className="text-xs text-white/40 font-light mt-0.5">Referral scale relative to absolute company recruitment targets</p>
              </div>
              <div className="flex items-center gap-4 font-mono text-[9px] uppercase tracking-wider">
                <div className="flex items-center gap-1.5 text-[#C5A059]">
                  <span className="w-2 h-2 bg-[#C5A059]" /> Client Placed
                </div>
                <div className="flex items-center gap-1.5 text-white/40">
                  <span className="w-2 h-2 bg-white/20" /> Active Hiring
                </div>
              </div>
            </div>

            {/* Rendered bar chart */}
            <div className="h-44 flex items-end justify-between px-2 gap-4 mt-8 border-b border-white/10 pb-2">
              {[
                { company: "Google", refer: 45, hire: 80 },
                { company: "Amazon", refer: 65, hire: 95 },
                { company: "Meta", refer: 30, hire: 70 },
                { company: "Apple", refer: 20, hire: 50 },
                { company: "Netflix", refer: 15, hire: 40 },
                { company: "Infosys", refer: 85, hire: 110 },
              ].map((bar, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full flex items-end gap-1 h-28">
                    {/* Referrals sub bar */}
                    <div 
                      className="bg-[#C5A059] w-1/2 hover:opacity-80 transition-all duration-500" 
                      style={{ height: `${(bar.refer / 120) * 100}%` }}
                    />
                    {/* Hiring scale bar */}
                    <div 
                      className="bg-white/10 w-1/2 hover:bg-white/20 transition-all duration-500" 
                      style={{ height: `${(bar.hire / 120) * 100}%` }}
                    />
                  </div>
                  <span className="font-mono text-[9px] uppercase tracking-wider text-white/50 truncate max-w-full">
                    {bar.company}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right column (Mock timer and roadmap trackers) */}
        <div id="dashboard-right-column-side" className="lg:col-span-4 flex flex-col gap-6">

          {/* Simulated Countdown tracker box */}
          <div className="bg-[#121212] border border-white/10 p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#C5A059]/5 rounded-full blur-3xl pointer-events-none" />

            <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-3">
              <span className="bg-[#C5A059]/10 text-[#C5A059] text-[9px] font-mono tracking-widest font-bold uppercase px-2 py-0.5 border border-[#C5A059]/20">
                TIME WINDOW
              </span>
              <span className="font-mono text-[10px] text-white/30 uppercase tracking-widest">LIVE TRACKING</span>
            </div>

            <h4 className="font-serif font-light text-sm italic text-[#E0E0E0]">Automated Mock Assessment</h4>
            <p className="text-white/40 text-xs leading-relaxed mt-2 font-light">
              Your next system-prompt alignment evaluation is queued:
            </p>

            {/* Countdown digital display */}
            <div className="flex items-center justify-between gap-1 mt-5 mb-6">
              <div className="flex-1 bg-black py-3 border border-white/10 text-center">
                <span className="font-mono text-xl font-bold text-white tracking-tight">
                  {String(countdown.hours).padStart(2, "0")}
                </span>
                <p className="font-mono text-[9px] text-white/30 uppercase mt-0.5 tracking-wider">HRS</p>
              </div>
              <span className="text-white/25 font-bold font-mono">:</span>
              <div className="flex-1 bg-black py-3 border border-white/10 text-center">
                <span className="font-mono text-xl font-bold text-white tracking-tight">
                  {String(countdown.mins).padStart(2, "0")}
                </span>
                <p className="font-mono text-[9px] text-white/30 uppercase mt-0.5 tracking-wider">MIN</p>
              </div>
              <span className="text-white/25 font-bold font-mono">:</span>
              <div className="flex-1 bg-black py-3 border border-[#C5A059]/30 text-center">
                <span className="font-mono text-xl font-bold text-[#C5A059] tracking-tight">
                  {String(countdown.secs).padStart(2, "0")}
                </span>
                <p className="font-mono text-[9px] text-[#C5A059]/60 uppercase mt-0.5 tracking-wider">SEC</p>
              </div>
            </div>

            <button
              id="dashboard-countdown-start-btn"
              onClick={() => onNavigateToTab("interviews")}
              className="w-full py-3.5 bg-transparent border border-[#C5A059]/50 hover:bg-[#C5A059]/10 text-[#C5A059] font-mono text-[10px] uppercase tracking-widest transition-all font-bold"
            >
              Review Practice Guide
            </button>
          </div>

          {/* Syllabus checklists (MNC track list indicators) */}
          <div className="bg-[#121212] border border-white/10 p-6">
            <h4 className="font-serif text-sm font-light italic text-[#E0E0E0] mb-4 flex items-center justify-between">
              Target Career Roadmaps
              <span className="text-[9px] font-mono font-bold text-[#C5A059] tracking-widest uppercase">3 packs</span>
            </h4>
            
            <div className="flex flex-col gap-3">
              {ROADMAP_DATA.map((rm) => {
                const percent = Math.round((rm.completedTasks / rm.totalTasks) * 100);
                return (
                  <div key={rm.id} className="p-4 bg-black border border-white/5 hover:border-[#C5A059]/35 transition-colors flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-[#C5A059] rounded-full"></span>
                        <span className="font-serif text-xs italic text-white/90">{rm.companyName} Prep Archive</span>
                      </div>
                      <span className="font-mono text-[9px] text-[#C5A059] font-bold">{percent}%</span>
                    </div>

                    {/* Progress Slider */}
                    <div className="w-full bg-white/5 h-1 overflow-hidden">
                      <div 
                        className="bg-[#C5A059] h-full transition-all duration-700" 
                        style={{ width: `${percent}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between font-mono text-[9px] text-white/30">
                      <span>{rm.completedTasks} / {rm.totalTasks} Done</span>
                      <span>{rm.roadmapsCount} Tracks unlocked</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
