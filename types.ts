
export interface Project {
  title: string;
  description: string;
  image: string;
  techStack: string[];
  link?: string;
  category: 'Full-Stack' | 'AI/ML' | 'IoT';
  technicalDetails?: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  description: string;
}

export interface Education {
  degree: string;
  institution: string;
  duration: string;
  grade: string;
}
