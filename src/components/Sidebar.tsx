import { UserProfile } from "../types";

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  onLogout: () => void;
  userProfile: UserProfile;
}

export default function Sidebar({ currentTab, setCurrentTab, onLogout, userProfile }: SidebarProps) {
  const tabs = [
    { id: "overview", name: "Overview", icon: "window" },
    { id: "interviews", name: "Interview Hub", icon: "psychology" },
    { id: "resources", name: "Resources Library", icon: "library_books" },
  ];

  return (
    <aside 
      id="side-nav-container"
      className="w-72 bg-[#080808] border-r border-white/10 flex flex-col justify-between py-8 h-screen sticky top-0 shrink-0 select-none font-sans"
    >
      {/* Brand Header */}
      <div className="px-6">
        <div className="flex items-center gap-3 border-b border-white/10 pb-6 mb-8">
          <div className="w-5 h-5 rounded-full border border-[#C5A059] flex items-center justify-center shrink-0">
            <div className="w-1.5 h-1.5 bg-[#C5A059] rounded-full"></div>
          </div>
          <div>
            <h1 className="font-serif font-light text-[#E0E0E0] text-sm tracking-[0.15em] uppercase leading-tight">
              SMART <span className="font-bold text-[#C5A059]">PLACEMENT</span>
            </h1>
            <p className="text-[9px] uppercase font-mono tracking-[0.2em] text-[#C5A059]/80 font-medium mt-0.5">
              AI BENCHMARK PORTAL
            </p>
          </div>
        </div>

        {/* Navigation Section */}
        <span className="text-[9px] uppercase tracking-[0.3em] font-mono text-white/30 px-4 block mb-3 font-semibold">NAVIGATION MATRIX</span>
        <nav id="nav-items-wrapper" className="flex flex-col gap-1.5">
          {tabs.map((tab) => {
            const isActive = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`sidebar-tab-${tab.id}`}
                onClick={() => setCurrentTab(tab.id)}
                className={`w-full flex items-center gap-3.5 px-4 py-3 border-l-2 transition-all duration-300 font-mono text-xs uppercase tracking-wider ${
                  isActive
                    ? "bg-[#121212] text-[#C5A059] border-[#C5A059] font-medium"
                    : "border-transparent text-white/50 hover:text-white hover:bg-white/5"
                }`}
              >
                <span className={`material-symbols-outlined text-[18px] ${isActive ? "text-[#C5A059]" : "text-white/20"}`}>
                  {tab.icon}
                </span>
                {tab.name}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Student Profile Card (Dynamic) */}
      <div id="sidebar-user-card" className="px-6">
        <div className="bg-[#121212] border border-white/10 p-5 relative overflow-hidden group">
          {/* Subtle Ambient Gold Hue */}
          <div className="absolute top-0 right-0 w-16 h-16 bg-[#C5A059]/5 rounded-full blur-2xl group-hover:bg-[#C5A059]/10 transition-all duration-500" />
          
          <div className="flex items-center gap-3 mb-4">
            <div className="relative shrink-0">
              <div className="w-10 h-10 rounded-none bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/40 flex items-center justify-center font-serif text-xs italic font-bold">
                {userProfile.name ? userProfile.name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase() : "CS"}
              </div>
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border border-[#080808] rounded-full animate-pulse" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-serif text-sm font-medium text-[#E0E0E0] italic truncate" title={userProfile.name}>{userProfile.name || "Student"}</h3>
              <p className="text-[9px] font-mono text-white/40 tracking-wider truncate" title={userProfile.degree}>{userProfile.degree || "CS Graduate"} • {userProfile.year || "2026"}</p>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs font-mono pt-3 border-t border-white/10">
            <span className="flex items-center gap-1.5 text-white/60">
              <span className="w-1.5 h-1.5 bg-[#C5A059] rounded-full"></span>
              GPA {userProfile.cgpa || "9.00"}
            </span>
            <span className="border border-[#C5A059]/40 px-2 py-0.5 text-[9px] font-bold text-[#C5A059] tracking-widest uppercase bg-[#C5A059]/5">
              READY
            </span>
          </div>

          {/* Logout Action */}
          <button
            id="sidebar-logout-btn"
            onClick={onLogout}
            className="w-full mt-4 flex items-center justify-center gap-2 py-2 border border-red-500/20 text-red-400 hover:bg-red-500/10 hover:border-red-500/40 transition-all duration-300 font-mono text-[10px] uppercase tracking-wider"
          >
            <span className="material-symbols-outlined text-[14px]">logout</span>
            Exit Journey
          </button>
        </div>
      </div>
    </aside>
  );
}
