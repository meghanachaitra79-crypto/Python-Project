export interface MncRoadmap {
  id: string;
  companyName: string;
  logoUrl: string;
  roadmapsCount: number;
  completedTasks: number;
  totalTasks: number;
}

export interface InterviewExperience {
  id: string;
  authorName: string;
  authorAvatar: string;
  company: string;
  role: string;
  date: string;
  content: string;
  status: "Placed" | "In Progress" | "Offered";
}

export interface StudyModule {
  id: string;
  title: string;
  authorName: string;
  authorAvatar: string;
  category: "Coding Prep" | "System Design" | "Aptitude" | "Core CS";
  readingTime: string;
  likes: number;
  unlocked: boolean;
  coverImage?: string;
  description: string;
}

export interface SkillBenchmarking {
  id: string;
  skillName: string;
  questionsCount: number;
  difficulty: "Easy" | "Medium" | "Hard";
  estimatedMinutes: number;
  completedPercent?: number;
}

export interface UserProfile {
  name: string;
  email: string;
  college: string;
  degree: string;
  year: string;
  cgpa: string;
  targetCompany: string;
  targetRole: string;
}

