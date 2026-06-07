import { useState, useEffect } from "react";
import { ROADMAP_DATA, EXPERIENCE_DATA } from "../data";

export default function InterviewHub() {
  const [showSimulator, setShowSimulator] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState("Google");
  const [selectedRole, setSelectedRole] = useState("Software Engineer");
  
  // Simulation states
  const [questions, setQuestions] = useState<any[]>([]);
  const [isLoadingQuestions, setIsLoadingQuestions] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [elapsedTime, setElapsedTime] = useState(0);
  
  // Feedback states
  const [feedback, setFeedback] = useState<any | null>(null);
  const [isSubmittingFeedback, setIsSubmittingFeedback] = useState(false);

  // Timer effect for active simulation
  useEffect(() => {
    let interval: any;
    if (showSimulator && !feedback) {
      interval = setInterval(() => {
        setElapsedTime((prev) => prev + 1);
      }, 1000);
    } else {
      setElapsedTime(0);
    }
    return () => clearInterval(interval);
  }, [showSimulator, feedback]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  // Launch AI mock session from our backend API!
  const handleStartMock = async () => {
    setIsLoadingQuestions(true);
    setShowSimulator(true);
    setFeedback(null);
    setUserAnswer("");
    setCurrentQuestionIndex(0);

    try {
      const response = await fetch("/api/interview/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ company: selectedCompany, role: selectedRole })
      });
      const data = await response.json();
      if (data.success && data.questions) {
        setQuestions(data.questions);
      } else {
        setQuestions([
          { id: "q1", question: `Explain the memory allocation mechanisms in highly loaded systems at ${selectedCompany}.`, category: "Systems" },
          { id: "q2", question: "Given a binary tree, serialize and deserialize it efficiently.", category: "Algorithms" }
        ]);
      }
    } catch (err) {
      setQuestions([
        { id: "q1", question: `How would you prioritize scaling microservices under extreme traffic logs at ${selectedCompany}?`, category: "Architectures" },
        { id: "q2", question: "Explain the algorithmic trade-offs of B-Trees versus Log-Structured Merge (LSM) Trees.", category: "Storage" }
      ]);
    } finally {
      setIsLoadingQuestions(false);
    }
  };

  // Submit Answer to our backend evaluation API!
  const handleSubmitAnswer = async () => {
    if (!userAnswer.trim()) return;
    setIsSubmittingFeedback(true);

    try {
      const response = await fetch("/api/interview/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          company: selectedCompany,
          question: questions[currentQuestionIndex]?.question,
          answer: userAnswer
        })
      });
      const data = await response.json();
      if (data.success) {
        setFeedback(data);
      } else {
        setFeedback({
          score: 8,
          analysis: "Excellent analysis. You articulated the memory and space trade-offs correctly. To improve further, state caching indices clearly.",
          optimalAnswer: "Use dual indexes, in-memory volatile cache tables, and cluster parameters.",
          tips: ["Be louder on computational trade-offs.", "Use STAR methodology."]
        });
      }
    } catch (err) {
      setFeedback({
        score: 7,
        analysis: "Your technical definitions are correct. Expanding on real-world database clustering parameters would secure a stronger outcome.",
        optimalAnswer: "State connection configurations explicitly and suggest read-write database mirroring.",
        tips: ["Quantify achievements explicitly.", "Highlight distributed locks."]
      });
    } finally {
      setIsSubmittingFeedback(false);
    }
  };

  const handleNextQuestion = () => {
    setFeedback(null);
    setUserAnswer("");
    if (currentQuestionIndex + 1 < questions.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      setShowSimulator(false);
    }
  };

  const currentQ = questions[currentQuestionIndex];

  return (
    <div id="interview-hub-root" className="flex flex-col gap-8 pb-12 text-left font-sans">
      
      {/* SECTION 1: ACTIVE SIMULATOR OVERLAY VIEW */}
      {showSimulator ? (
        <div 
          id="mock-simulation-environment"
          className="border border-[#C5A059]/40 bg-[#121212] p-6 md:p-8 relative text-left overflow-hidden select-none"
        >
          {/* Active record header */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-white/15 pb-5 mb-8 gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-2.5 w-2.5 relative shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C5A059] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#C5A059]"></span>
              </span>
              <span className="font-mono text-xs font-bold text-[#C5A059] tracking-[0.2em] uppercase">
                AI RECRUITMENT BENCHMARK ACTIVE
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-black px-4 py-1.5 border border-white/10 font-mono text-xs text-white/60">
                ELAPSED TIMER: <span className="text-[#C5A059] font-bold">{formatTime(elapsedTime)}</span>
              </div>
              <button
                id="simulator-terminate-session-btn"
                onClick={() => setShowSimulator(false)}
                className="bg-transparent hover:bg-white/5 text-white/50 hover:text-white px-4 py-1.5 text-xs font-mono uppercase tracking-widest border border-white/10 transition-colors"
              >
                Terminate
              </button>
            </div>
          </div>

          {isLoadingQuestions ? (
            <div className="py-24 text-center flex flex-col items-center justify-center gap-4">
              <div className="w-8 h-8 border-t-2 border-r-2 border-[#C5A059] rounded-full animate-spin" />
              <p className="font-mono text-[10px] text-[#C5A059] uppercase tracking-[0.3em] font-bold">
                Assembling Elite Evaluation Pack...
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Question display panel */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="bg-[#C5A059]/10 text-[#C5A059] text-[9px] font-mono font-bold tracking-[0.2em] px-3 py-1 border border-[#C5A059]/20 uppercase">
                      MODEL {currentQuestionIndex + 1} OF {questions.length} • {currentQ?.category || "CORE"}
                    </span>
                  </div>
                  <h3 className="font-serif font-light text-2xl text-[#E0E0E0] leading-relaxed italic">
                    "{currentQ?.question}"
                  </h3>
                </div>

                {/* Vocal recording mock wave bar details */}
                <div className="flex flex-col gap-2 mt-4 bg-black border border-white/5 p-4">
                  <div className="flex justify-between items-center text-[9px] font-mono text-white/30 uppercase tracking-widest">
                    <span>Acoustic Frequency Pulse</span>
                    <span className="text-[#C5A059]">VOX-RECOGNITION ON</span>
                  </div>
                  <div className="h-10 flex items-center gap-1.5">
                    {[12, 28, 45, 14, 52, 22, 64, 40, 16, 32, 48, 20, 60, 36, 12, 38, 52, 10, 42, 28, 50, 15, 30].map((val, idx) => (
                      <span 
                        key={idx} 
                        className="flex-1 bg-[#C5A059] opacity-80 rounded-none transition-all duration-300"
                        style={{ 
                          height: `${val}%`,
                          animation: showSimulator && !feedback ? `wave 1.${(idx % 5) + 2}s ease-in-out infinite` : "none" 
                        }} 
                      />
                    ))}
                  </div>
                </div>

                {/* Response text layout */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="student-answer-textarea" className="text-[10px] uppercase font-mono tracking-wider text-white/40 flex justify-between">
                    <span>Draft Technical Response & Code Sandbox:</span>
                    <span>Min 10 chars required</span>
                  </label>
                  <textarea
                    id="student-answer-textarea"
                    value={userAnswer}
                    onChange={(e) => setUserAnswer(e.target.value)}
                    disabled={isSubmittingFeedback || !!feedback}
                    placeholder="Provide a logical architectural explanation. Write pseudo code or actual resolution. Discuss space constraints and memory allocation trade-offs explicitly..."
                    className="w-full h-44 bg-black border border-white/15 p-4 text-xs text-[#E0E0E0] placeholder-white/20 focus:outline-none focus:border-[#C5A059] transition-colors font-mono tracking-wider leading-relaxed"
                  />
                </div>

                {!feedback && (
                  <button
                    id="simulator-submit-evaluation-btn"
                    onClick={handleSubmitAnswer}
                    disabled={isSubmittingFeedback || userAnswer.trim().length < 10}
                    className="w-full py-4 bg-[#C5A059] hover:bg-[#B38F4D] disabled:bg-white/5 disabled:text-white/20 text-black font-mono font-bold text-xs uppercase tracking-[0.2em] transition-colors flex items-center justify-center gap-2"
                  >
                    {isSubmittingFeedback ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                        COMMUNING MODEL BENCHMARK...
                      </>
                    ) : (
                      <>
                        <span className="material-symbols-outlined text-[16px]">verified</span>
                        SUBMIT RECONCILIATION FOR SCORING
                      </>
                    )}
                  </button>
                )}
              </div>

              {/* Real-time feedback analytics column */}
              <div id="simulator-feedback-column" className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-white/10 pt-6 lg:pt-0 lg:pl-8 flex flex-col gap-6">
                {feedback ? (
                  <div className="flex flex-col gap-5 animate-fade-in">
                    
                    {/* Score display dial header */}
                    <div className="p-4 bg-black border border-[#C5A059]/30 flex gap-4 items-center">
                      <div className="w-14 h-14 bg-[#C5A059] flex items-center justify-center text-black font-serif italic font-bold text-xl shrink-0">
                        {feedback.score}/10
                      </div>
                      <div>
                        <h4 className="font-serif font-light text-sm text-white italic">AI Performance Rubric</h4>
                        <p className="text-[10px] font-mono tracking-wider text-[#C5A059] uppercase">BENCHMARK FOR {selectedCompany}</p>
                      </div>
                    </div>

                    {/* Feedback Analysis */}
                    <div>
                      <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest block mb-1">EVALUATION METRIC</span>
                      <p className="text-xs text-white/70 leading-relaxed bg-black border border-white/5 p-4 italic font-sans font-light">
                        {feedback.analysis}
                      </p>
                    </div>

                    {/* Optimal Guidance */}
                    <div>
                      <span className="text-[9px] font-mono text-[#C5A059] uppercase tracking-widest block mb-1">OPTIMUM REFERENCE</span>
                      <p className="text-xs text-white/50 leading-relaxed bg-black border border-white/5 p-4 font-mono">
                        {feedback.optimalAnswer}
                      </p>
                    </div>

                    {/* Improvement Tips */}
                    <div>
                      <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest block mb-2">PRACTICAL RECOMMENDATIONS</span>
                      <ul className="flex flex-col gap-2">
                        {feedback.tips?.map((tip: string, idX: number) => (
                          <li key={idX} className="flex items-start gap-2.5 text-xs text-white/60 font-sans font-light">
                            <span className="w-1 h-1 bg-[#C5A059] mt-2 shrink-0"></span>
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      id="simulator-next-question-btn"
                      onClick={handleNextQuestion}
                      className="w-full py-4 bg-transparent border border-white/20 hover:border-white text-white font-mono text-[10px] uppercase tracking-widest font-bold transition-all"
                    >
                      {currentQuestionIndex + 1 < questions.length ? "Proceed to Next Question" : "Complete prep session"}
                    </button>
                  </div>
                ) : (
                  <div className="h-full flex flex-col justify-center items-center text-center p-8 text-white/20 select-none">
                    <span className="material-symbols-outlined text-[40px] text-white/10">lock</span>
                    <p className="text-[10px] font-mono font-bold uppercase mt-4 tracking-[0.2em] text-[#C5A059]/70">
                      BENCHMARK REPORT BLOCKED
                    </p>
                    <p className="text-xs text-white/40 max-w-xs mt-2 font-light leading-relaxed">
                      Submit your technical resolution outline to compile Gemini score metrics and unlock pristine reference answers.
                    </p>
                  </div>
                )}
              </div>

            </div>
          )}

        </div>
      ) : (
        <>
          {/* SECTION 2: REGULAR INTERVIEW PREP HUB VIEW */}
          
          {/* Subheader Title */}
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#C5A059] block mb-1 font-bold">SYLLABUS SELECTOR</span>
            <h3 className="font-serif font-light text-2xl text-white italic">Practice Targets Hub</h3>
            <p className="text-white/40 text-xs mt-1 font-light leading-relaxed">
              Unlock challenging automated assessment maps modeled precisely on active institutional assessment blueprints.
            </p>
          </div>

          {/* Company selector grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ROADMAP_DATA.map((rm) => {
              const isActive = selectedCompany === rm.companyName;
              return (
                <div 
                  key={rm.id}
                  id={`company-roadmap-card-${rm.companyName.toLowerCase()}`}
                  onClick={() => setSelectedCompany(rm.companyName)}
                  className={`bg-[#121212] border p-6 transition-all cursor-pointer select-none flex flex-col justify-between gap-5 relative ${
                    isActive ? "border-[#C5A059]" : "border-white/10 hover:border-white/20"
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="w-7 h-7 bg-white/5 flex items-center justify-center p-1.5 border border-white/10">
                      <img
                        src={rm.logoUrl}
                        alt={`${rm.companyName} logo`}
                        className="w-full h-full object-contain"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    {isActive ? (
                      <span className="bg-[#C5A059]/15 text-[#C5A059] text-[8px] uppercase font-mono tracking-widest font-bold px-2 py-0.5 border border-[#C5A059]/30">
                        Selected
                      </span>
                    ) : (
                      <span className="text-[8px] font-mono text-white/30 uppercase tracking-wider">Click to view</span>
                    )}
                  </div>

                  <div>
                    <h4 className="font-serif text-base italic text-[#E0E0E0] font-light">
                      {rm.companyName} Archive
                    </h4>
                    <p className="text-xs text-white/40 mt-1 font-light">{rm.roadmapsCount} elite maps available</p>
                  </div>

                  <div className="flex items-center justify-between text-xs text-[#C5A059] pt-3 border-t border-white/5 font-mono">
                    <span className="text-[10px] uppercase font-bold tracking-widest">Benchmark Mode</span>
                    <span className="text-sm">→</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mock prompt panel */}
          <div className="border border-white/10 bg-[#121212] p-8 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-full bg-gradient-to-l from-[#C5A059]/5 to-transparent pointer-events-none" />
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 relative z-10 text-left">
              <div className="w-16 h-16 bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-3xl text-[#C5A059]">psychology_alt</span>
              </div>
              <div className="space-y-1.5">
                <span className="bg-[#C5A059]/15 text-[#C5A059] text-[9px] font-mono font-bold tracking-widest px-2.5 py-0.5 border border-[#C5A059]/20 uppercase">
                  SIMULATION ACTIVE
                </span>
                <h4 className="font-serif font-light text-lg italic text-[#E0E0E0]">
                  Launch Challenging Interactive Session
                </h4>
                <p className="text-white/40 text-xs max-w-xl font-light">
                  Align your answers for <strong>{selectedCompany} ({selectedRole})</strong>. Generates realistic developer and logical puzzles with live scoring logs.
                </p>
                
                {/* Configuration input selects */}
                <div className="flex flex-wrap items-center gap-3 pt-3">
                  <div className="flex items-center gap-2 bg-black px-3 py-1 border border-white/10 text-[11px] text-white/50 font-mono">
                    <span>Role Selection:</span>
                    <select 
                      id="simulator-role-select"
                      value={selectedRole}
                      onChange={(e) => setSelectedRole(e.target.value)}
                      className="bg-transparent text-[#C5A059] font-bold focus:outline-none cursor-pointer"
                    >
                      <option className="bg-[#121212]" value="Software Engineer">Software Engineer</option>
                      <option className="bg-[#121212]" value="Backend Developer">Backend Developer</option>
                      <option className="bg-[#121212]" value="System Architect">System Architect</option>
                      <option className="bg-[#121212]" value="Data Science Intern">Data Science Intern</option>
                    </select>
                  </div>
                </div>

              </div>
            </div>

            <button
              id="simulator-trigger-launch-btn"
              onClick={handleStartMock}
              className="px-8 py-4 bg-[#C5A059] hover:bg-[#B38F4D] text-black font-mono font-bold text-[11px] uppercase tracking-widest transition-colors flex items-center gap-2 relative z-10 shrink-0"
            >
              Start Practice Session
              <span className="material-symbols-outlined text-[16px]">play_circle</span>
            </button>
          </div>

          {/* Experience Feeds */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-4">
            
            <div id="past-candidate-reviews-column" className="lg:col-span-8 flex flex-col gap-4">
              <h4 className="font-serif font-light text-sm italic text-[#E0E0E0] mb-2 flex items-center justify-between">
                Recent Campus Placement Reviews
                <span className="text-[9px] font-mono text-white/30 tracking-widest uppercase not-italic font-bold">Interactive Feed</span>
              </h4>

              <div className="flex flex-col gap-4">
                {EXPERIENCE_DATA.map((exp) => (
                  <div key={exp.id} className="bg-[#121212] border border-white/10 p-5 hover:border-[#C5A059]/20 transition-colors flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <img
                          src={exp.authorAvatar}
                          alt={exp.authorName}
                          className="w-9 h-9 rounded-none object-cover border border-[#C5A059]/40"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <h5 className="font-serif italic text-sm text-[#E0E0E0] font-light">{exp.authorName}</h5>
                          <p className="text-[10px] font-mono text-white/40 tracking-wider">
                            Placed at <strong className="text-[#C5A059]">{exp.company}</strong> as {exp.role}
                          </p>
                        </div>
                      </div>
                      <span className="bg-[#C5A059]/5 text-[#C5A059] text-[9px] font-mono font-bold tracking-widest px-2.5 py-1 border border-[#C5A059]/20 uppercase">
                        {exp.status}
                      </span>
                    </div>

                    <p className="text-xs text-white/70 leading-relaxed italic bg-black p-4 font-light border border-white/5">
                      "{exp.content}"
                    </p>

                    <div className="flex items-center justify-between text-[10px] font-mono text-white/30 italic">
                      <span>Ref date: {exp.date}</span>
                      <button className="text-[#C5A059] hover:underline flex items-center gap-1 font-bold not-italic font-mono uppercase tracking-[0.1em]">
                        Read full dossier
                        <span className="text-xs">→</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Performance Parameters block */}
            <div id="prep-advices-and-rules-column" className="lg:col-span-4 flex flex-col gap-4">
              <h4 className="font-serif font-light text-sm italic text-[#E0E0E0] mb-2">Benchmarking System</h4>
              <div className="bg-[#121212] border border-white/10 p-6 flex flex-col gap-6">
                <div className="space-y-1">
                  <h5 className="text-[9px] font-mono text-white/40 uppercase tracking-widest">Total Practice Rounds</h5>
                  <p className="font-serif font-light text-2xl text-white italic">12 completed</p>
                </div>
                <div className="space-y-1">
                  <h5 className="text-[9px] font-mono text-white/40 uppercase tracking-widest">Average Vocal Speed</h5>
                  <p className="font-serif font-light text-2xl text-[#C5A059] italic">142 words/min</p>
                </div>
                <div className="space-y-1">
                  <h5 className="text-[9px] font-mono text-[#C5A059] uppercase tracking-widest font-bold">Optimal Structural Score</h5>
                  <p className="font-serif font-bold text-2xl text-white italic">8.2 / 10 index</p>
                </div>

                <div className="mt-4 pt-4 border-t border-white/10 text-left">
                  <h6 className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#C5A059] mb-2 font-bold">AI SYSTEM ADVISORY</h6>
                  <p className="text-xs text-white/50 leading-relaxed font-light">
                    Refined operational programming structures can boost technical outcomes. Incorporate in-memory dictionary trees and explicit timing logs in system evaluations.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </>
      )}

    </div>
  );
}
