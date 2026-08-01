export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  features: string[];
  techStack: string[];
  highlights: string[];
  category: 'Full Stack' | 'AI Powered' | 'SRE & Systems' | 'Internship';
  githubUrl?: string;
  liveDemoAvailable?: boolean;
}

export interface SkillCategory {
  title: string;
  skills: { name: string; level: number; iconName?: string; highlight?: boolean }[];
}

export interface InternshipRole {
  company: string;
  role: string;
  duration: string;
  location?: string;
  projectWorkedOn: string;
  responsibilities: string[];
  techStack: string[];
  highlights: string[];
}

export interface EducationDetail {
  degree: string;
  branch: string;
  status: string;
  cgpa: string;
  expectedGraduation: string;
  period: string;
  institution?: string;
  relevantCoursework: string[];
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  badge: string;
  date: string;
  credentialId?: string;
  verifyUrl?: string;
  description: string;
}

export interface CodingProfileItem {
  id: string;
  platform: string;
  stats: string;
  badgeText: string;
  profileUrl: string;
  color: string;
  iconName: string;
  highlights: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  description: string;
  tag: string;
  iconName: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  mode?: 'gemini' | 'smart_fallback';
}
