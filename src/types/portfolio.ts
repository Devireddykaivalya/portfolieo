export type SkillCategory = {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
};

export type ExperienceItem = {
  id: string;
  role: string;
  organization: string;
  location: string;
  duration: string;
  summary: string;
  responsibilities: string[];
  contributionHighlight: string;
  technologies: string[];
};

export type ProjectItem = {
  id: string;
  title: string;
  year: string;
  category: string;
  tagline: string;
  description: string;
  keyFeatures: string[];
  contribution: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl: string;
  badge?: string;
};

export type EducationItem = {
  id: string;
  degree: string;
  branch: string;
  institution: string;
  location: string;
  period: string;
  graduationYear: string;
  score: string;
  highlights: string[];
};

export type CertificationItem = {
  id: string;
  title: string;
  issuer: string;
  credentialNote: string;
};

export type AchievementItem = {
  id: string;
  title: string;
  organization: string;
  year: string;
  explanation: string;
};

export type PortfolioData = {
  personal: {
    greeting: string;
    fullName: string;
    displayName: string;
    initials: string;
    roleHeadline: string;
    shortIntro: string;
    location: string;
    email: string;
    phone: string;
    resumeUrl: string;
    resumeFilename: string;
    tagline: string;
    socials: {
      github: string;
      linkedin: string;
      email: string;
    };
    profileHighlights: {
      label: string;
      value: string;
    }[];
  };
  about: {
    headline: string;
    paragraphs: string[];
    highlights: {
      title: string;
      description: string;
    }[];
  };
  skillCategories: SkillCategory[];
  experiences: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  achievements: AchievementItem[];
};
