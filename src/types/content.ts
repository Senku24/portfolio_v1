export type SocialIcon = "github" | "linkedin" | "mail" | "twitter" | "globe";

export interface Profile {
  name: string;
  title: string;
  tagline: string;
  description: string;
  monogram: string;
  education: {
    degree: string;
    school: string;
    location: string;
  };
  about: {
    bio: string;
    problems: string;
    values: string;
    seeking: string;
  };
}

export interface SocialLink {
  label: string;
  href: string;
  icon: SocialIcon;
}

export interface SkillCategory {
  name: string;
  skills: string[];
}

export interface Experience {
  role: string;
  org: string;
  dates: string;
  bullets: string[];
  stack: string[];
  outcome?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date?: string;
  credentialUrl?: string;
}

export interface ProjectLinks {
  live?: string;
  github?: string;
  caseStudy?: string;
}

export interface Project {
  id: string;
  name: string;
  summary: string;
  problem: string;
  solution: string;
  impact?: string;
  stack: string[];
  features: string[];
  links: ProjectLinks;
  featured: boolean;
  image?: string;
}

export interface CaseStudy {
  projectId: string;
  title: string;
  context: string;
  challenge: string;
  approach: string;
  architecture: string;
  results: string;
  lessons: string;
}

export type TimelineType =
  | "education"
  | "work"
  | "project"
  | "milestone"
  | "certification";

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  type: TimelineType;
}

export interface WritingEntry {
  title: string;
  summary: string;
  date: string;
  href?: string;
  tags?: string[];
}

export interface ContactChannel {
  type: "email" | "linkedin" | "github" | "resume" | "calendar";
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface TrustStat {
  label: string;
  value: string;
}
