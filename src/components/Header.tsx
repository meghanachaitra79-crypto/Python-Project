import { useState, useEffect } from "react";
import { UserProfile } from "../types";

interface HeaderProps {
  title: string;
  badgeContent?: string;
  onNavigateToLanding?: () => void;
  userProfile?: UserProfile;
}

export default function Header({ title, badgeContent, onNavigateToLanding, userProfile }: HeaderProps) {
  const [time, setTime] = useState<string>("");
  const [showNotifications, setShowNotifications] = useState(false);

  // Live real-time clock updating every second
  useEffect(() => {
    const updateTime = () => {
      const date = new Date();
      setTime(date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const alerts = [
    { id: "a1", text: "New SWE interview roadmap added for Meta candidates", category: "Resources", time: "10m ago" },
    { id: "a2", text: "Your mock interview feedback scored 8.4/10", category: "Interview Hub", time: "2h ago" },
    { id: "a3", text: "Google pre-placement talk starting soon", category: "Alerts", time: "4h ago" },
  ];

  return (
    <header 
      id="main-app-header"
      className="h-20 border-b border-white/10 bg-[#0A0A0A]/95 backdrop-blur-md px-8 flex items-center justify-between sticky top-0 z-30 select-none"
    >
      {/* Title with optional badge */}
      <div className="flex items-center gap-4">
        <h2 className="font-serif font-light text-xl italic text-[#E0E0E0] tracking-wide">
          {title}
        </h2>
        {badgeContent && (
          <span className="bg-[#C5A059]/10 text-[#C5A059] text-[9px] font-mono tracking-[0.2em] font-bold py-1 px-3 uppercase border border-[#C5A059]/20 rounded-none">
            {badgeContent}
          </span>
        )}
      </div>

      {/* Right Controls Container */}
      <div className="flex items-center gap-6">
        {/* Dynamic Digital Clock */}
        <div id="header-interactive-clock" className="flex items-center gap-2 bg-[#121212] px-3.5 py-1.5 border border-white/10">
          <span className="material-symbols-outlined text-[15px] text-[#C5A059]">schedule</span>
          <span className="font-mono text-xs font-semibold text-[#C5A059] tracking-[0.1em]">
            {time || "12:00:00"} UTC
          </span>
        </div>

        {/* Notifications Dropdown Selector */}
        <div className="relative">
          <button
            id="header-notification-bell-btn"
            onClick={() => setShowNotifications(!showNotifications)}
            className="w-10 h-10 border border-white/15 hover:border-white flex items-center justify-center text-[#E0E0E0] transition-colors relative"
          >
            <span className="material-symbols-outlined text-[18px]">notifications</span>
            <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-[#C5A059] rounded-full" />
          </button>

          {showNotifications && (
            <div id="notifications-dropdown-card" className="absolute right-0 mt-3 w-80 bg-[#121212] border border-white/10 p-5 shadow-2xl z-50">
              <div className="flex items-center justify-between mb-4 border-b border-white/15 pb-2">
                <h4 className="font-serif font-light text-xs italic text-[#E0E0E0]">Recruitment Broadcasts</h4>
                <span className="text-[9px] font-mono text-[#C5A059] uppercase tracking-widest font-bold">3 alerts</span>
              </div>
              <div className="flex flex-col gap-3">
                {alerts.map((alert) => (
                  <div key={alert.id} className="p-3 bg-[#080808] border border-white/5 hover:border-[#C5A059]/30 transition-all">
                    <div className="flex justify-between items-start gap-1 mb-2">
                      <span className="bg-[#C5A059]/10 text-[#C5A059] text-[8px] uppercase font-mono font-bold px-1.5 py-0.5 border border-[#C5A059]/20">
                        {alert.category}
                      </span>
                      <span className="text-[8px] font-mono text-white/30">{alert.time}</span>
                    </div>
                    <p className="text-xs text-white/70 leading-normal font-sans font-light">{alert.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Global Landing redirection option */}
        {onNavigateToLanding && (
          <button
            id="header-home-globe-link"
            onClick={onNavigateToLanding}
            className="flex items-center gap-1.5 px-4 py-2 border border-white/10 hover:border-white text-[10px] font-mono uppercase tracking-wider text-[#A0A0A0] hover:text-white transition-all"
          >
            <span className="material-symbols-outlined text-[13px]">public</span>
            Portal Home
          </button>
        )}

        {/* Mini profile marker */}
        <div className="w-8 h-8 bg-[#C5A059]/10 text-[#C5A059] border border-white/15 flex items-center justify-center font-serif text-[10px] italic font-semibold shrink-0 select-none">
          {userProfile?.name ? userProfile.name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase() : "CS"}
        </div>
      </div>
    </header>
  );
}
