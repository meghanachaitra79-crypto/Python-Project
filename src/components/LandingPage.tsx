import React, { useState } from "react";
import { motion } from "motion/react";
import { IMAGE_PREVIEW_DASHBOARD } from "../data";
import { UserProfile } from "../types";

interface LandingPageProps {
  onStartJourney: (profile: UserProfile) => void;
  onExploreResources?: () => void;
}

export default function LandingPage({ onStartJourney, onExploreResources }: LandingPageProps) {
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [loginMode, setLoginMode] = useState<"signin" | "register">("signin");
  
  const [signInEmail, setSignInEmail] = useState("");
  const [signInPassword, setSignInPassword] = useState("");
  const [signInCompany, setSignInCompany] = useState("Google");

  const [formData, setFormData] = useState<UserProfile>({
    name: "",
    email: "",
    college: "",
    degree: "B.Tech in Computer Science and Engineering",
    year: "2026",
    cgpa: "9.20",
    targetCompany: "Google",
    targetRole: "Software Development Engineer"
  });

  const [formError, setFormError] = useState("");

  const templates = [
    {
      label: "Google SDE Aspirant",
      profile: {
        name: "Meghana Chaitra",
        email: "meghanachaitra79@gmail.com",
        college: "BITS Pilani",
        degree: "B.Tech in Computer Science",
        year: "2026",
        cgpa: "9.45",
        targetCompany: "Google",
        targetRole: "Software Engineer I"
      }
    },
    {
      label: "Amazon Dev Candidate",
      profile: {
        name: "Karan Mehta",
        email: "karan.mehta@outlook.com",
        college: "IIT Madras",
        degree: "B.Tech in Information Technology",
        year: "2026",
        cgpa: "9.12",
        targetCompany: "Amazon",
        targetRole: "SDE I"
      }
    },
    {
      label: "Meta Product Innovator",
      profile: {
        name: "Sarah Jenkins",
        email: "sarah.j@ucla.edu",
        college: "UCLA",
        degree: "B.S. in Computer Science",
        year: "2027",
        cgpa: "3.91",
        targetCompany: "Meta",
        targetRole: "Frontend Engineer"
      }
    }
  ];

  const handleApplyTemplate = (profile: typeof formData) => {
    if (loginMode === "signin") {
      setSignInEmail(profile.email);
      setSignInCompany(profile.targetCompany);
    } else {
      setFormData(profile);
    }
    setFormError("");
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginMode === "signin") {
      if (!signInEmail.trim()) {
        setFormError("Please enter your email.");
        return;
      }
      
      const matchedTemplate = templates.find(
        (t) => t.profile.email.toLowerCase() === signInEmail.trim().toLowerCase()
      );
      
      if (matchedTemplate) {
        onStartJourney(matchedTemplate.profile);
      } else {
        const emailParts = signInEmail.split("@")[0] || "candidate";
        const formattedName = emailParts
          .split(/[\._\-]/)
          .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
          .join(" ");

        onStartJourney({
          name: formattedName,
          email: signInEmail.trim(),
          college: "Stanford University",
          degree: "Computer Science Specialist",
          year: "2026",
          cgpa: "9.40",
          targetCompany: signInCompany,
          targetRole: "Software Engineer"
        });
      }
    } else {
      if (!formData.name.trim()) {
        setFormError("Please enter your name.");
        return;
      }
      if (!formData.email.trim()) {
        setFormError("Please enter your email.");
        return;
      }
      onStartJourney(formData);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 80, damping: 20 } }
  };

  return (
    <div id="landing-page-root" className="min-h-screen bg-[#0A0A0A] text-[#E0E0E0] selection:bg-[#C5A059]/30">
      {/* Top Navigation */}
      <nav className="max-w-7xl mx-auto px-12 py-10 flex flex-col md:flex-row justify-between items-center border-b border-white/10 relative z-10 gap-6">
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 rounded-full border border-[#C5A059] flex items-center justify-center">
            <div className="w-1.5 h-1.5 bg-[#C5A059] rounded-full"></div>
          </div>
          <span className="font-serif text-2xl tracking-[0.2em] font-light uppercase text-[#E0E0E0]">
            SMART <span className="font-bold text-[#C5A059]">PLACEMENT</span>
          </span>
        </div>
        
        <div className="flex space-x-10 text-[10px] uppercase tracking-[0.3em] font-mono opacity-60 text-white/80">
          <span className="hover:opacity-100 transition-opacity cursor-pointer">Platform</span>
          <span className="hover:opacity-100 transition-opacity cursor-pointer" onClick={onExploreResources}>Curriculum</span>
          <span className="hover:opacity-100 transition-opacity cursor-pointer">Heritage</span>
          <span className="hover:opacity-100 transition-opacity cursor-pointer">System</span>
        </div>

        {!showLoginForm ? (
          <button
            id="landing-hero-top-join-btn"
            onClick={() => setShowLoginForm(true)}
            className="px-10 py-3.5 border border-white/20 text-[11px] uppercase tracking-[0.2em] font-bold text-white hover:bg-white hover:text-black transition-colors duration-300"
          >
            Join Portal
          </button>
        ) : (
          <button
            id="landing-hero-back-btn"
            onClick={() => setShowLoginForm(false)}
            className="px-10 py-3.5 border border-[#C5A059]/20 text-[11px] uppercase tracking-[0.2em] font-bold text-[#C5A059] hover:bg-[#C5A059]/10 transition-colors duration-300"
          >
            ← View Design
          </button>
        )}
      </nav>

      {/* Hero or Login Segment conditional transition */}
      <div className="max-w-7xl mx-auto px-12 pt-16 pb-16 relative z-10">
        {!showLoginForm ? (
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            {/* Left Branding / Copy Section */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center text-left">
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
              >
                <span className="text-[10px] uppercase tracking-[0.4em] text-[#C5A059] font-bold">
                  Est. 2026 — AI BENCHMARKING SYSTEM
                </span>
              </motion.div>

              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-5xl sm:text-6xl lg:text-7xl leading-[1.1] font-light mb-8 italic font-serif text-[#E0E0E0]"
              >
                Defining the <br/>
                <span className="not-italic font-bold tracking-tighter text-[#C5A059]">New Career Standard</span>
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-base md:text-lg leading-relaxed opacity-50 max-w-md mb-12 font-light text-[#E0E0E0]"
              >
                An exploration of professional benchmarks through a contemporary lens. Prepare with high-pressure AI mock sessions, personalized corporate syllabus maps, and ATS resume design.
              </motion.p>

              {/* Actions */}
              <motion.div 
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row items-center gap-6"
              >
                <button
                  id="landing-hero-start-journey-btn"
                  onClick={() => setShowLoginForm(true)}
                  className="w-full sm:w-auto px-10 py-4 bg-[#C5A059] text-black text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-[#B38F4D] transition-colors"
                >
                  Start Your Journey
                </button>
                <button
                  id="landing-hero-view-curriculum-btn"
                  onClick={onExploreResources || (() => setShowLoginForm(true))}
                  className="w-full sm:w-auto px-10 py-4 border border-white/20 text-[11px] uppercase tracking-[0.2em] font-bold text-white hover:border-white transition-colors"
                >
                  View Curriculum
                </button>
              </motion.div>
            </div>

            {/* Right Geometric Presentation Section (Mirroring Aeterna style) */}
            <div className="w-full lg:w-1/2 relative bg-[#121212] flex items-center justify-center p-8 lg:p-20 border border-white/10 rounded-sm overflow-hidden min-h-[480px]">
              <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] to-transparent opacity-50"></div>
              
              <div className="relative w-full h-[320px] lg:h-[400px] border border-white/5 flex items-center justify-center">
                {/* Visual Abstract Boxes */}
                <div className="absolute w-52 lg:w-64 h-[320px] lg:h-[380px] bg-gradient-to-b from-[#222] to-[#0a0a0a] rotate-12 -translate-x-12 opacity-80 shadow-2xl border border-white/5"></div>
                <div className="absolute w-52 lg:w-64 h-[320px] lg:h-[380px] bg-gradient-to-b from-[#C5A059] to-[#8A6D3B] -rotate-6 translate-x-8 opacity-20 border border-[#C5A059]/10"></div>
                
                <div className="z-10 text-center">
                  <div className="text-[120px] lg:text-[150px] font-serif italic text-white/5 select-none leading-none mb-[-30px] lg:mb-[-50px]">S</div>
                  <div className="text-[10px] uppercase tracking-[0.4em] text-white/30 border-t border-white/10 pt-4 px-6 inline-block">
                    Limited Edition Series No. 2026
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto bg-[#121212] border border-[#C5A059]/30 p-8 md:p-12 text-left relative overflow-hidden"
          >
            {/* Design accents */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#C5A059]/5 pointer-events-none rounded-full blur-2xl" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#C5A059]/5 pointer-events-none rounded-full blur-2xl" />

            <div className="mb-8 border-b border-white/10 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-[9px] font-mono text-[#C5A059] tracking-[0.3em] uppercase block mb-1">SECURE CREATIVE PORTAL</span>
                <h2 className="font-serif font-light text-2xl text-white italic">
                  {loginMode === "signin" ? "Candidate Portal Authentication" : "Candidate Credentials Registration"}
                </h2>
              </div>
              <div className="text-right">
                <span className="text-[9px] font-mono text-emerald-400 border border-emerald-500/20 bg-emerald-500/5 px-2 py-0.5 uppercase tracking-wider font-bold">
                  ● SYSTEM READY
                </span>
              </div>
            </div>

            {/* Mode Toggle Tabs */}
            <div className="flex border-b border-white/10 mb-8">
              <button
                type="button"
                onClick={() => { setLoginMode("signin"); setFormError(""); }}
                className={`pb-4 px-6 text-[10px] font-mono uppercase tracking-[0.2em] font-semibold border-b-2 transition-all ${
                  loginMode === "signin"
                    ? "border-[#C5A059] text-[#C5A059]"
                    : "border-transparent text-white/40 hover:text-white/80"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => { setLoginMode("register"); setFormError(""); }}
                className={`pb-4 px-6 text-[10px] font-mono uppercase tracking-[0.2em] font-semibold border-b-2 transition-all ${
                  loginMode === "register"
                    ? "border-[#C5A059] text-[#C5A059]"
                    : "border-transparent text-white/40 hover:text-white/80"
                }`}
              >
                Register Profile
              </button>
            </div>

            {/* Industry Templates quick selector */}
            <div className="mb-6 bg-black/40 border border-white/5 p-4">
              <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest font-semibold block mb-2.5">
                Quick Profile Sandbox Presets (One-Click Pre-fill)
              </span>
              <div className="flex flex-wrap gap-2.5">
                {templates.map((tpl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleApplyTemplate(tpl.profile)}
                    className="px-3 py-1.5 bg-[#1a1a1a] hover:bg-[#C5A059]/10 border border-white/10 hover:border-[#C5A059]/40 text-[10px] font-mono text-[#C5A059] uppercase tracking-wider transition-all"
                  >
                    {tpl.label}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-6">
              {formError && (
                <div className="p-3.5 bg-red-500/10 border border-red-500/30 text-red-400 font-mono text-xs uppercase tracking-wider">
                  ERROR: {formError}
                </div>
              )}

              {loginMode === "signin" ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest font-bold">Primary Email Addr</label>
                    <input
                      type="email"
                      value={signInEmail}
                      onChange={(e) => { setSignInEmail(e.target.value); setFormError(""); }}
                      placeholder="e.g. meghanachaitra79@gmail.com"
                      className="bg-black border border-white/10 py-3 px-4 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#C5A059] transition-colors font-mono tracking-wider focus:ring-1 focus:ring-[#C5A059]"
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest font-bold">Access Password / Security Key</label>
                    <input
                      type="password"
                      value={signInPassword}
                      onChange={(e) => setSignInPassword(e.target.value)}
                      placeholder="••••••••"
                      className="bg-black border border-white/10 py-3 px-4 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#C5A059] transition-colors font-mono tracking-wider focus:ring-1 focus:ring-[#C5A059]"
                    />
                  </div>

                  <div className="flex flex-col md:col-span-2 gap-1.5">
                    <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest font-bold">Target Company Focus</label>
                    <select
                      value={signInCompany}
                      onChange={(e) => setSignInCompany(e.target.value)}
                      className="bg-black border border-white/10 py-3 px-4 text-xs text-[#E0E0E0] focus:outline-none focus:border-[#C5A059] transition-colors font-mono tracking-wider focus:ring-1 focus:ring-[#C5A059] w-full"
                    >
                      <option value="Google">Google</option>
                      <option value="Amazon">Amazon</option>
                      <option value="Meta">Meta</option>
                      <option value="Netflix">Netflix</option>
                      <option value="Apple">Apple</option>
                      <option value="Goldman Sachs">Goldman Sachs</option>
                    </select>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest font-bold">Candidate Full Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Sarah Jenkins"
                      className="bg-black border border-white/10 py-3 px-4 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#C5A059] transition-colors font-mono tracking-wider focus:ring-1 focus:ring-[#C5A059]"
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest font-bold">Primary Email Addr</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. sarah@university.edu"
                      className="bg-black border border-white/10 py-3 px-4 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#C5A059] transition-colors font-mono tracking-wider focus:ring-1 focus:ring-[#C5A059]"
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest font-bold">University / College</label>
                    <input
                      type="text"
                      value={formData.college}
                      onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                      placeholder="e.g. Stanford University"
                      className="bg-black border border-white/10 py-3 px-4 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#C5A059] transition-colors font-mono tracking-wider focus:ring-1 focus:ring-[#C5A059]"
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest font-bold">Academic Degree & Branch</label>
                    <input
                      type="text"
                      value={formData.degree}
                      onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                      placeholder="e.g. B.Tech in CS"
                      className="bg-black border border-white/10 py-3 px-4 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#C5A059] transition-colors font-mono tracking-wider focus:ring-1 focus:ring-[#C5A059]"
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest font-bold">Graduation Year</label>
                    <input
                      type="text"
                      value={formData.year}
                      onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                      placeholder="e.g. 2026"
                      className="bg-black border border-white/10 py-3 px-4 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#C5A059] transition-colors font-mono tracking-wider focus:ring-1 focus:ring-[#C5A059]"
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest font-bold">Cumulative CGPA / GPA</label>
                    <input
                      type="text"
                      value={formData.cgpa}
                      onChange={(e) => setFormData({ ...formData, cgpa: e.target.value })}
                      placeholder="e.g. 9.15/10 or 3.90/4.0"
                      className="bg-black border border-white/10 py-3 px-4 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#C5A059] transition-colors font-mono tracking-wider focus:ring-1 focus:ring-[#C5A059]"
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest font-bold">Target Company Focus</label>
                    <select
                      value={formData.targetCompany}
                      onChange={(e) => setFormData({ ...formData, targetCompany: e.target.value })}
                      className="bg-black border border-white/10 py-3 px-4 text-xs text-white focus:outline-none focus:border-[#C5A059] transition-colors font-mono tracking-wider focus:ring-1 focus:ring-[#C5A059]"
                    >
                      <option value="Google">Google</option>
                      <option value="Amazon">Amazon</option>
                      <option value="Meta">Meta</option>
                      <option value="Netflix">Netflix</option>
                      <option value="Apple">Apple</option>
                      <option value="Goldman Sachs">Goldman Sachs</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest font-bold">Target Practice Role</label>
                    <input
                      type="text"
                      value={formData.targetRole}
                      onChange={(e) => setFormData({ ...formData, targetRole: e.target.value })}
                      placeholder="e.g. Software Development Engineer"
                      className="bg-black border border-white/10 py-3 px-4 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#C5A059] transition-colors font-mono tracking-wider focus:ring-1 focus:ring-[#C5A059]"
                      required
                    />
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-white/15 flex flex-col sm:flex-row gap-4 items-center justify-between">
                <p className="text-[10px] text-white/40 font-mono italic">
                  Information will be persisted safely for formatting real-time placements feedback.
                </p>
                <button
                  id="landing-submit-credentials-btn"
                  type="submit"
                  className="w-full sm:w-auto px-12 py-4 bg-[#C5A059] hover:bg-[#B38F4D] text-black font-mono font-bold text-[11px] uppercase tracking-[0.2em] transition-all"
                >
                  {loginMode === "signin" ? "Authenticate & Sign In" : "Register & Join Portal"}
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </div>

      {/* Dashboard Preview Section */}
      <div className="max-w-7xl mx-auto px-12 py-10">
        <div className="text-left mb-6">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#C5A059] block mb-2">INTERFACE REVIEW</span>
          <h2 className="text-xl font-light font-serif italic text-[#E0E0E0]">The Active Candidate Framework</h2>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.99, y: 15 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative border border-white/10 bg-[#121212] p-2 hover:border-[#C5A059]/30 transition-all shadow-2xl"
        >
          <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 bg-black/40 text-[10px] font-mono text-white/40">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
            </div>
            <span>https://portal.smartplacement.com/alex-rivera</span>
            <div className="w-4 h-4 rounded-full border border-white/10 flex items-center justify-center">
              <div className="w-1 h-1 bg-[#C5A059] rounded-full"></div>
            </div>
          </div>
          <div className="overflow-hidden">
            <img 
              src={IMAGE_PREVIEW_DASHBOARD}
              alt="Smart Placement Dashboard Preview"
              className="w-full h-auto object-cover opacity-90 hover:opacity-100 transition-opacity duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>
      </div>

      {/* Trusted By MNC Section */}
      <div className="border-y border-white/10 bg-[#080808] py-10 select-none">
        <div className="max-w-7xl mx-auto px-12">
          <p className="text-center font-serif text-sm italic opacity-50 mb-6 text-[#E0E0E0]">
            Trusted by candidates placed globally at prominent corporate institutions
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-16 gap-y-6 text-[11px] font-mono uppercase tracking-[0.3em] opacity-40 hover:opacity-75 transition-all">
            <span className="hover:text-[#C5A059] transition-colors">GOOGLE</span>
            <span className="hover:text-[#C5A059] transition-colors">AMAZON</span>
            <span className="hover:text-[#C5A059] transition-colors">MICROSOFT</span>
            <span className="hover:text-[#C5A059] transition-colors">META</span>
            <span className="text-[#C5A059] opacity-100 font-semibold tracking-[0.4em]">GOLDMAN SACHS</span>
          </div>
        </div>
      </div>

      {/* Bento Grid Features - Sharp minimal blocks */}
      <div className="max-w-7xl mx-auto px-12 py-24 relative z-10">
        <div className="text-left mb-16">
          <span className="text-[10px] uppercase tracking-[0.4em] text-[#C5A059] block mb-2 font-bold">HERITAGE MECHANISM</span>
          <h2 className="font-serif font-light text-3xl md:text-4xl text-[#E0E0E0] italic">
            Engineered for <span className="not-italic font-bold text-[#C5A059] tracking-tight">Prime Technical benchmarks</span>
          </h2>
          <p className="text-[#A0A0A0] max-w-xl mt-3 text-sm font-light">
            An meticulous workflow targeting behavioral depth, algorithmic execution, and system systems architectures.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-12 gap-6"
        >
          {/* Card 1: AI Mock */}
          <motion.div 
            variants={itemVariants}
            className="md:col-span-8 bg-[#121212] border border-white/10 p-10 relative overflow-hidden flex flex-col justify-between group hover:border-[#C5A059]/40 transition-all text-left"
          >
            <div>
              <span className="text-[#C5A059] font-mono text-[10px] uppercase font-bold tracking-[0.3em] block mb-4">Mechanism — 01</span>
              <h3 className="font-serif font-light text-2xl text-[#E0E0E0] mb-4 italic">
                AI-Simulated Mock Assessments
              </h3>
              <p className="text-[#888888] text-sm leading-relaxed max-w-md font-light">
                Launch interactive rigorous mock rooms configured against institutional scoring keys. Generates detailed feedback analysis, STAR alignment reports, and speech evaluations.
              </p>
            </div>
            <div className="mt-8 text-[11px] font-mono uppercase tracking-[0.2em] text-[#C5A059] flex items-center gap-2">
              Explore Rubrics <span className="text-lg">→</span>
            </div>
          </motion.div>

          {/* Card 2: Stats */}
          <motion.div 
            variants={itemVariants}
            className="md:col-span-4 bg-[#121212] border border-white/10 p-10 flex flex-col justify-between group hover:border-[#C5A059]/40 transition-all text-left"
          >
            <div>
              <span className="text-[#C5A059] font-mono text-[10px] uppercase font-bold tracking-[0.3em] block mb-4 font-semibold">METRICS — 02</span>
              <h3 className="font-serif font-light text-4xl text-[#E0E0E0] italic">94%</h3>
            </div>
            <div className="mt-6">
              <p className="text-white/60 font-mono text-[10px] uppercase font-bold tracking-[0.2em] mb-2">Practice Velocity</p>
              <p className="text-[#888888] text-xs font-light leading-relaxed">
                Structured response maps build immediate feedback validation inside candidate profile trackers.
              </p>
            </div>
          </motion.div>

          {/* Card 3: Resume builder */}
          <motion.div 
            variants={itemVariants}
            className="md:col-span-4 bg-[#121212] border border-white/10 p-10 flex flex-col justify-between group hover:border-[#C5A059]/40 transition-all text-left"
          >
            <div>
              <span className="text-[#C5A059] font-mono text-[10px] uppercase font-bold tracking-[0.3em] block mb-4">CREATIVE — 03</span>
              <h3 className="font-serif font-light text-xl text-[#E0E0E0] mb-2 italic">
                AI Resume Architect
              </h3>
              <p className="text-[#888888] text-xs font-light leading-relaxed">
                Synthesize engineering achievements into pristine, ATS-compliant Markdown documentation tailored for targeted engineering roles.
              </p>
            </div>
            <div className="mt-6 text-[10px] font-mono uppercase text-[#C5A059] tracking-widest">
              SYSTEM INTEGRATED
            </div>
          </motion.div>

          {/* Card 4: Library */}
          <motion.div 
            variants={itemVariants}
            className="md:col-span-8 bg-[#121212] border border-white/10 p-10 relative overflow-hidden flex flex-col justify-between group hover:border-[#C5A059]/40 transition-all text-left"
          >
            <div>
              <span className="text-[#C5A059] font-mono text-[10px] uppercase font-bold tracking-[0.3em] block mb-4">ARCHIVE — 04</span>
              <h3 className="font-serif font-light text-2xl text-[#E0E0E0] mb-4 italic">
                The Placement Syllabus Archive
              </h3>
              <p className="text-[#888888] text-sm leading-relaxed max-w-lg font-light">
                Immediate credentials to verified core technology prep sheets, algorithmic logic models, and fully annotated system standard files.
              </p>
            </div>
            <div className="mt-8 text-[11px] font-mono uppercase tracking-[0.2em] text-[#C5A059] flex items-center gap-2">
              Browse Reference Sheets <span className="text-lg">→</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Elegant Standard corporate CTA Block */}
      <div className="max-w-7xl mx-auto px-12 pb-28">
        <div className="border border-white/10 bg-[#121212] p-16 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#C5A059]/5 blur-3xl" />
          
          <span className="text-[10px] uppercase tracking-[0.4em] text-[#C5A059] font-bold block mb-4">
            BEGIN PORTAL ATELIER
          </span>
          <h2 className="font-serif font-light text-4xl text-[#E0E0E0] mb-6 italic">
            Unlock the <span className="not-italic font-bold text-[#C5A059]">Elite System</span> Credentials
          </h2>
          <p className="text-white/40 max-w-lg mx-auto mb-10 text-sm font-light leading-relaxed">
            Register your candidate credentials immediately and gain access to the complete suite of mock sessions, analytics logs, and templates.
          </p>

          <button
            id="landing-cta-bottom-join-btn"
            onClick={() => {
              setShowLoginForm(true);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="px-10 py-4 bg-[#C5A059] hover:bg-[#B38F4D] text-black text-[12px] uppercase tracking-[0.2em] font-bold transition-all"
          >
            Access Smart Placement Now
          </button>
        </div>
      </div>

      {/* Georgia Aeterna styled Elegant Footer */}
      <footer className="border-t border-white/10 bg-[#080808]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4">
          <div className="p-8 border-r border-[#12141a]/10 md:border-b-0 border-b border-white/10">
            <div className="text-[10px] uppercase tracking-widest opacity-40 mb-2">Philosophy</div>
            <div className="text-lg font-light font-serif italic text-[#C5A059]">Timeless Precision</div>
          </div>
          <div className="p-8 border-r border-[#12141a]/10 md:border-b-0 border-b border-white/10">
            <div className="text-[10px] uppercase tracking-widest opacity-40 mb-2">Credentials</div>
            <div className="text-lg font-light font-serif italic text-[#E0E0E0]">Gemini Enterprise Core</div>
          </div>
          <div className="p-8 border-r border-[#12141a]/10 md:border-b-0 border-b border-white/10">
            <div className="text-[10px] uppercase tracking-widest opacity-40 mb-2">Availability</div>
            <div className="text-lg font-light font-serif italic text-[#E0E0E0]">Immediate Access</div>
          </div>
          <div className="p-8 flex items-center justify-between">
            <div>
              <div className="text-[10px] uppercase tracking-widest opacity-40 mb-1">Inquiries</div>
              <div className="text-xs font-mono">concierge@smartplacement.com</div>
            </div>
            <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-[#C5A059] rounded-full"></div>
            </div>
          </div>
        </div>
        
        {/* Underfoot copyrights */}
        <div className="border-t border-white/10 py-6 px-12 text-center text-[10px] text-white/30 font-mono flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© 2026 SMART PLACEMENT SYSTEM. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-6">
            <span className="hover:text-white transition-colors cursor-pointer">Security Key</span>
            <span>•</span>
            <span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
