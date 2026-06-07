import React, { useState, useEffect } from "react";
import { STUDY_MODULES, BENCHMARKING_TESTS } from "../data";
import { UserProfile } from "../types";

interface ResourcesLibraryProps {
  userProfile: UserProfile;
}

export default function ResourcesLibrary({ userProfile }: ResourcesLibraryProps) {
  const [activeFilter, setActiveFilter] = useState("All Materials");
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  
  // Benchmark test simulation states
  const [activeBenchmarkTest, setActiveBenchmarkTest] = useState<any | null>(null);
  const [testSimulatorStep, setTestSimulatorStep] = useState(0);
  const [testSimulatorProgress, setTestSimulatorProgress] = useState(0);

  // Resume builder states loaded dynamically from userProfile
  const [resumeData, setResumeData] = useState({
    name: userProfile.name,
    education: `${userProfile.degree}, CGPA ${userProfile.cgpa} (Graduating ${userProfile.year}) at ${userProfile.college}`,
    targetRole: userProfile.targetRole,
    skills: "React, Node.js, Express, TypeScript, C++, PostgreSQL, Redis, Docker, System Design",
    experienceSummary: "Successfully built server-side data proxies, led undergraduate open-source project, implemented localized caches reducing API response latencies by 45%."
  });
  const [resumeOutput, setResumeOutput] = useState<string | null>(null);
  const [isGeneratingResume, setIsGeneratingResume] = useState(false);
  const [copiedIndicator, setCopiedIndicator] = useState(false);

  const categories = ["All Materials", "Coding Prep", "System Design", "Aptitude"];

  // Toggle bookmark
  const toggleBookmark = (id: string) => {
    setBookmarks((prev) => 
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Run skill benchmark loading steps sequentially!
  useEffect(() => {
    let interval: any;
    if (activeBenchmarkTest) {
      interval = setInterval(() => {
        setTestSimulatorProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          const nextVal = prev + Math.floor(Math.random() * 15) + 5;
          return Math.min(nextVal, 100);
        });
      }, 400);
    } else {
      setTestSimulatorProgress(0);
      setTestSimulatorStep(0);
    }
    return () => clearInterval(interval);
  }, [activeBenchmarkTest]);

  useEffect(() => {
    if (activeBenchmarkTest) {
      if (testSimulatorProgress < 25) {
        setTestSimulatorStep(0); // Initializing secure environment
      } else if (testSimulatorProgress < 55) {
        setTestSimulatorStep(1); // Allocating sandbox parameters
      } else if (testSimulatorProgress < 85) {
        setTestSimulatorStep(2); // Preparing video feed
      } else {
        setTestSimulatorStep(3); // Loading corporate banking
      }
    }
  }, [testSimulatorProgress, activeBenchmarkTest]);

  const testSteps = [
    "Initializing secure environmental context...",
    "Allocating container sandbox session parameters...",
    "Preparing video feed and voice recording elements...",
    "Injecting verified corporate syllabus questions..."
  ];

  const handleStartBenchmarkSimulation = (test: any) => {
    setActiveBenchmarkTest(test);
    setTestSimulatorProgress(0);
    setTestSimulatorStep(0);
  };

  const handleFinishBenchmarkSimulation = () => {
    setActiveBenchmarkTest(null);
  };

  // Real-time resume generator targeting Gemini backend.
  const handleGenerateResume = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGeneratingResume(true);
    setResumeOutput(null);
    setCopiedIndicator(false);

    try {
      const response = await fetch("/api/resume/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(resumeData)
      });
      const data = await response.json();
      if (data.success && data.resumeMarkdown) {
        setResumeOutput(data.resumeMarkdown);
      } else {
        setResumeOutput(`### ${resumeData.name}\n**Target:** ${resumeData.targetRole}\n- Fallback resume format active. Set your key secrets securely.`);
      }
    } catch (err) {
      setResumeOutput(`### ${resumeData.name}\n**Target:** ${resumeData.targetRole}\n- Server connectivity error. Fallback resume template completed.`);
    } finally {
      setIsGeneratingResume(false);
    }
  };

  const handleCopyResume = () => {
    if (!resumeOutput) return;
    navigator.clipboard.writeText(resumeOutput);
    setCopiedIndicator(true);
    setTimeout(() => {
      setCopiedIndicator(false);
    }, 2000);
  };

  // Custom parser converting markdown to HTML structure cleanly and avoiding crash
  const renderMarkdownToHtml = (markdown: string) => {
    let replaced = markdown
      .replace(/^### (.*$)/gim, '<h4 class="font-serif font-light text-[#C5A059] mt-4 mb-2 text-sm italic">$1</h4>')
      .replace(/^#### (.*$)/gim, '<h5 class="font-mono text-white/80 mt-3 mb-1 pb-1 border-b border-white/5">$1</h5>')
      .replace(/^---\s*$/gim, '<hr class="border-white/10 my-4" />')
      .replace(/^\* \*\*(.*?)\*\*(.*$)/gim, '<li class="text-xs text-white/60 ml-4 list-square mb-1"><strong>$1</strong>$2</li>')
      .replace(/^\* (.*$)/gim, '<li class="text-xs text-white/50 ml-4 list-square mb-1">$1</li>')
      .replace(/^- (.*$)/gim, '<li class="text-xs text-white/50 ml-4 list-square mb-1">$1</li>')
      .replace(/\*\*(.*?)\*\//g, '<strong>$1</strong>');
    return replaced.split("\n").join("<br />");
  };

  // Filter study modules dynamically based on selected tag
  const filteredModules = STUDY_MODULES.filter(
    (mod) => activeFilter === "All Materials" || mod.category === activeFilter
  );

  return (
    <div id="resources-root-container" className="flex flex-col gap-8 pb-12 text-left font-sans">
      
      {/* Simulation loader rendering sequential benchmarking tests */}
      {activeBenchmarkTest && (
        <div id="benchmark-secure-loader-overlay" className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-6 select-none">
          <div className="bg-[#121212] border border-[#C5A059]/40 max-w-md w-full p-8 text-center flex flex-col gap-6">
            <div className="flex justify-center">
              <span className="material-symbols-outlined text-[42px] text-[#C5A059] animate-spin">shield_with_heart</span>
            </div>
            
            <div className="space-y-1">
              <h4 className="font-serif font-light text-xl text-white italic">
                Secure Sandbox Benchmarking
              </h4>
              <p className="font-mono text-[9px] text-[#C5A059] uppercase tracking-widest font-bold">
                {activeBenchmarkTest.skillName} Evaluation
              </p>
            </div>

            {/* Test loading progress bar */}
            <div className="w-full bg-white/5 h-1.5 overflow-hidden border border-white/10 mt-2">
              <div 
                className="bg-[#C5A059] h-full transition-all duration-300"
                style={{ width: `${testSimulatorProgress}%` }}
              />
            </div>

            <div className="space-y-1 py-1">
              <p className="text-xs font-mono text-white/60 min-h-12 leading-relaxed">
                {testSteps[testSimulatorStep]}
              </p>
              <p className="text-[10px] text-white/40 font-mono">SECURE PARAMETER CHECK: {testSimulatorProgress}%</p>
            </div>

            {testSimulatorProgress >= 100 ? (
              <div className="flex flex-col gap-3 animate-fade-in text-left">
                <div className="p-4 bg-black border border-white/10 text-xs text-white/70 leading-relaxed italic">
                  Interactive evaluation context configured successfully. All testing telemetry verified.
                </div>
                <button
                  id="benchmark-simulation-close-btn"
                  onClick={handleFinishBenchmarkSimulation}
                  className="w-full py-4 bg-[#C5A059] hover:bg-[#B38F4D] text-black font-mono font-bold text-xs uppercase tracking-widest"
                >
                  Enter Assessment Room
                </button>
              </div>
            ) : (
              <p className="text-[11px] text-white/30 max-w-xs mx-auto italic font-light">
                Verifying system variables, active candidate parameters, and non-blocking environments...
              </p>
            )}
          </div>
        </div>
      )}

      {/* Main Grid: Info layers matches exact layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column (Materials ecosystem, filters, modules list) */}
        <div id="resources-left-panel" className="lg:col-span-7 flex flex-col gap-6">
          
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#C5A059] font-bold block mb-1">SYLLABUS CORE</span>
            <h3 className="font-serif font-light text-2xl text-white italic">Learning Materials</h3>
            <p className="text-white/40 text-xs mt-1 font-light">
              Explore elegant diagnostic cards, solved technical worksheets, and reference system paradigms.
            </p>
          </div>

          {/* Filters selection at top */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const isActive = activeFilter === cat;
              return (
                <button
                  key={cat}
                  id={`resource-filter-btn-${cat.toLowerCase().replace(/\s+/g, "-")}`}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-4 py-2 text-xs font-mono tracking-widest uppercase transition-all ${
                    isActive 
                      ? "bg-black text-[#C5A059] border border-[#C5A059]" 
                      : "text-white/50 hover:text-white bg-[#121212] border border-white/5 hover:bg-white/5"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Featured Study modules list */}
          <div className="flex flex-col gap-5">
            {filteredModules.map((mod) => {
              const isBookmarked = bookmarks.includes(mod.id);
              return (
                <div 
                  key={mod.id}
                  id={`study-module-card-${mod.id}`}
                  className="bg-[#121212] border border-white/10 overflow-hidden flex flex-col md:flex-row"
                >
                  {mod.coverImage && (
                    <div className="md:w-44 shrink-0 relative bg-black/40 overflow-hidden min-h-[140px] md:min-h-0">
                      <img
                        src={mod.coverImage}
                        alt={mod.title}
                        className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}

                  <div className="p-5 flex-1 flex flex-col justify-between gap-5 text-left">
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-start gap-1">
                        <span className="bg-black text-[#C5A059] text-[8px] uppercase font-mono tracking-[0.2em] font-bold px-2 py-0.5 border border-[#C5A059]/20">
                          {mod.category}
                        </span>
                        
                        {/* Bookmark interactive button */}
                        <button
                          id={`bookmark-btn-${mod.id}`}
                          onClick={() => toggleBookmark(mod.id)}
                          className="text-white/30 hover:text-[#C5A059] transition-all"
                        >
                          <span className={`material-symbols-outlined text-[19px] ${isBookmarked ? "text-[#C5A059]" : ""}`}>
                            {isBookmarked ? "bookmark_added" : "bookmark"}
                          </span>
                        </button>
                      </div>

                      <h4 className="font-serif italic font-light text-base text-[#E0E0E0] hover:text-[#C5A059] transition-colors">
                        {mod.title}
                      </h4>
                      <p className="text-white/40 text-xs leading-relaxed font-light">
                        {mod.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-white/5 text-[9px] font-mono text-white/30 tracking-wider">
                      <div className="flex items-center gap-2">
                        <img
                          src={mod.authorAvatar}
                          alt={mod.authorName}
                          className="w-4 h-4 rounded-full object-cover border border-[#C5A059]/50"
                          referrerPolicy="no-referrer"
                        />
                        <span>BY {mod.authorName.toUpperCase()}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span>{mod.readingTime.toUpperCase()}</span>
                        <span>•</span>
                        <span className="flex items-center gap-0.5 text-[#C5A059]">
                          <span className="material-symbols-outlined text-[11px] fill-[#C5A059]">favorite</span>
                          {mod.likes} FAVS
                        </span>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Right Column (Skill Benchmarking, AI Resume builder) */}
        <div id="resources-right-panel" className="lg:col-span-5 flex flex-col gap-6 text-left">
          
          {/* Skill Benchmarking Card lists */}
          <div className="bg-[#121212] border border-white/10 p-6 text-left">
            <h4 className="font-serif italic text-sm text-white/90 font-light mb-4 flex items-center justify-between">
              Performance Checkmarks
              <span className="text-[9px] font-mono text-[#C5A059] font-bold tracking-widest uppercase">3 testbeds</span>
            </h4>
            <div className="flex flex-col gap-3">
              {BENCHMARKING_TESTS.map((test) => (
                <div key={test.id} className="p-4 bg-black border border-white/5 hover:border-[#C5A059]/30 transition-colors flex flex-col gap-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h5 className="font-serif text-sm italic text-[#E0E0E0] font-light">{test.skillName}</h5>
                      <p className="font-mono text-[9px] text-white/40 tracking-wider uppercase mt-1">
                        {test.questionsCount} ITEMS • {test.difficulty} • {test.estimatedMinutes} MIN
                      </p>
                    </div>
                    {test.completedPercent && test.completedPercent > 0 ? (
                      <span className="bg-[#C5A059]/10 text-[#C5A059] text-[8px] uppercase font-mono font-bold px-2 py-0.5 border border-[#C5A059]/35">
                        {test.completedPercent}% SCORE
                      </span>
                    ) : (
                      <span className="bg-white/5 text-white/30 text-[8px] uppercase font-mono font-bold px-2 py-0.5 border border-white/5">
                        LOCKED
                      </span>
                    )}
                  </div>

                  <button
                    id={`start-benchmark-test-${test.id}`}
                    onClick={() => handleStartBenchmarkSimulation(test)}
                    className="w-full py-2.5 bg-transparent border border-[#C5A059]/40 hover:bg-[#C5A059]/10 text-[#C5A059] font-mono font-bold text-xs uppercase tracking-widest transition-colors flex items-center justify-center gap-1"
                  >
                    <span className="material-symbols-outlined text-[14px]">play_circle</span>
                    {test.completedPercent && test.completedPercent > 0 ? "Re-take evaluation" : "Initialize evaluation"}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* AI Resume Builder section */}
          <div className="bg-[#121212] border border-white/10 p-6 text-left">
            <h4 className="font-serif italic font-light text-base text-white mb-1.5 flex items-center gap-2">
              <span className="material-symbols-outlined text-lg text-[#C5A059]">description</span>
              Elite AI Resume Builder
            </h4>
            <p className="text-white/40 text-xs leading-relaxed mb-6 font-light">
              Submit your technical landmarks, core stack expertise, and academic parameters to generate an ATS-ready design dossier.
            </p>

            <form onSubmit={handleGenerateResume} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest font-bold">Candidate Full Name</label>
                <input
                  type="text"
                  value={resumeData.name}
                  onChange={(e) => setResumeData({ ...resumeData, name: e.target.value })}
                  placeholder="e.g. Your Name"
                  className="bg-black border border-white/10 py-2.5 px-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#C5A059] transition-colors font-mono tracking-wider"
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest font-bold">Education Degrees</label>
                <input
                  type="text"
                  value={resumeData.education}
                  onChange={(e) => setResumeData({ ...resumeData, education: e.target.value })}
                  placeholder="e.g. B.Tech Computer Science, CGPA 9.1"
                  className="bg-black border border-white/10 py-2.5 px-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#C5A059] transition-colors font-mono tracking-wider"
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest font-bold">Target Industry Role</label>
                <input
                  type="text"
                  value={resumeData.targetRole}
                  onChange={(e) => setResumeData({ ...resumeData, targetRole: e.target.value })}
                  placeholder="e.g. Software Development Engineer III"
                  className="bg-black border border-white/10 py-2.5 px-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#C5A059] transition-colors font-mono tracking-wider"
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest font-bold">Core Stack Skills</label>
                <input
                  type="text"
                  value={resumeData.skills}
                  onChange={(e) => setResumeData({ ...resumeData, skills: e.target.value })}
                  placeholder="e.g. React, C++, System Design"
                  className="bg-black border border-white/10 py-2.5 px-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#C5A059] transition-colors font-mono tracking-wider"
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest font-bold">Achievements & Projects Summary</label>
                <textarea
                  value={resumeData.experienceSummary}
                  onChange={(e) => setResumeData({ ...resumeData, experienceSummary: e.target.value })}
                  placeholder="Describe your prominent professional or academic landmarks..."
                  className="bg-black border border-white/10 py-2.5 px-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#C5A059] h-20 transition-colors font-mono tracking-wider leading-relaxed"
                  required
                />
              </div>

              <button
                id="ai-resume-generator-trigger-btn"
                type="submit"
                disabled={isGeneratingResume}
                className="w-full py-4 bg-[#C5A059] hover:bg-[#B38F4D] text-black font-mono font-bold text-xs uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
              >
                {isGeneratingResume ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                    COMPILING MODEL SUMMARY...
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-[15px]">auto_awesome</span>
                    Build ATS-Optimized Copy
                  </>
                )}
              </button>
            </form>

            {/* Generated resume showcase box */}
            {resumeOutput && (
              <div id="ai-generated-resume-preview-card" className="mt-6 p-5 bg-black border border-white/15 text-left relative animate-fade-in">
                <div className="flex justify-between items-center mb-4 pb-2.5 border-b border-white/10">
                  <span className="text-[9px] font-mono font-bold text-[#C5A059] uppercase tracking-widest">
                    Gemini Production Output
                  </span>
                  <div className="flex items-center gap-3">
                    {copiedIndicator && (
                      <span className="text-[9px] font-mono text-emerald-400 uppercase tracking-wider animate-pulse">Copied!</span>
                    )}
                    <button 
                      onClick={handleCopyResume}
                      className="text-[10px] font-mono uppercase tracking-widest text-white/50 hover:text-white transition-colors"
                    >
                      [ COPY DOSSIER ]
                    </button>
                  </div>
                </div>
                
                {/* Visual rendering panel using custom parser */}
                <div 
                  className="font-sans text-xs text-[#E0E0E0] leading-relaxed overflow-y-auto max-h-96 pr-2 scrollbar-thin text-left select-text"
                  dangerouslySetInnerHTML={{ __html: renderMarkdownToHtml(resumeOutput) }}
                />
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}
