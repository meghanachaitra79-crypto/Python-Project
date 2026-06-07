import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import LandingPage from "./components/LandingPage";
import Dashboard from "./components/Dashboard";
import InterviewHub from "./components/InterviewHub";
import ResourcesLibrary from "./components/ResourcesLibrary";
import { UserProfile } from "./types";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem("smart_placement_logged_in") === "true";
  });
  const [currentTab, setCurrentTab] = useState<string>("overview");

  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const stored = localStorage.getItem("smart_placement_user_profile");
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        // Ignore fallback
      }
    }
    return {
      name: "Meghana Chaitra",
      email: "meghanachaitra79@gmail.com",
      college: "BITS Pilani",
      degree: "B.Tech in Computer Science",
      year: "2026",
      cgpa: "9.45",
      targetCompany: "Google",
      targetRole: "Software Engineer I"
    };
  });

  useEffect(() => {
    localStorage.setItem("smart_placement_logged_in", String(isLoggedIn));
  }, [isLoggedIn]);

  const handleLogin = (profile: UserProfile) => {
    setUserProfile(profile);
    localStorage.setItem("smart_placement_user_profile", JSON.stringify(profile));
    setIsLoggedIn(true);
    setCurrentTab("overview");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  // Maps tab keys to human titles
  const getTabTitle = () => {
    switch (currentTab) {
      case "overview":
        return `${userProfile.name} • Overview Dashboard`;
      case "interviews":
        return "Company-wise Interview Hub";
      case "resources":
        return "Placement prep & Resources Library";
      default:
        return "Smart Placement Hub";
    }
  };


  return (
    <AnimatePresence mode="wait">
      {!isLoggedIn ? (
        <motion.div
          key="landing"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <LandingPage 
            onStartJourney={handleLogin}
            onExploreResources={() => {
              const guestProfile: UserProfile = {
                name: "Guest Student",
                email: "guest@smartplacement.edu",
                college: "Tech Academy",
                degree: "Computer Science Major",
                year: "2026",
                cgpa: "9.00",
                targetCompany: "Google",
                targetRole: "Software Engineer"
              };
              handleLogin(guestProfile);
              setCurrentTab("resources");
            }}
          />
        </motion.div>
      ) : (
        <motion.div
          key="main-app"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="min-h-screen bg-[#0A0A0A] text-[#E0E0E0] flex flex-col md:flex-row relative"
        >
          {/* Sibling element sidebar */}
          <Sidebar
            currentTab={currentTab}
            setCurrentTab={setCurrentTab}
            onLogout={handleLogout}
            userProfile={userProfile}
          />

          {/* Right main body segment */}
          <div className="flex-1 flex flex-col overflow-y-auto h-screen relative">
            <Header 
              title={getTabTitle()}
              badgeContent={currentTab === "overview" ? "Ready" : "ACTIVE PRACTICE"}
              onNavigateToLanding={handleLogout}
              userProfile={userProfile}
            />

            {/* Layout Main Container */}
            <main id="app-main-content-scroll" className="p-8 flex-1 overflow-y-auto bg-[#0A0A0A]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTab}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full"
                >
                  {currentTab === "overview" && (
                    <Dashboard 
                      onNavigateToTab={(tab) => setCurrentTab(tab)} 
                      userProfile={userProfile}
                    />
                  )}
                  {currentTab === "interviews" && (
                    <InterviewHub />
                  )}
                  {currentTab === "resources" && (
                    <ResourcesLibrary userProfile={userProfile} />
                  )}
                </motion.div>
              </AnimatePresence>
            </main>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
