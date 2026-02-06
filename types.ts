
export interface Experience {
  company: string;
  role: string;
  period: string;
  points: string[];
  logo?: string;
}

export interface Project {
  title: string;
  description: string;
  tech: string[];
  metrics?: string;
  githubUrl?: string;
  liveUrl?: string;
  image: string;
}

export interface Achievement {
  title: string;
  description: string;
  rank?: string;
}

export interface SkillCategory {
  name: string;
  icon: string;
  skills: string[];
}
