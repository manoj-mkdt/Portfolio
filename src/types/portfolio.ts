export type ProjectEra = 'production' | 'university';

export interface ImpactMetric {
  label: string;
  value: string;
  detail: string;
}

export interface CaseStudy {
  id: string;
  era: ProjectEra;
  yearRange: string;
  role: string;
  title: string;
  subtitle: string;
  problem: string;
  architecture: string;
  impact: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  previewType: 'qualityops' | 'stability' | 'scratchpad';
}

export interface ArchiveProject {
  id: string;
  era: ProjectEra;
  year: string;
  context: string;
  title: string;
  summary: string;
  stack: string[];
  highlight: string;
}

export interface ExperienceRole {
  company: string;
  platform: string;
  location: string;
  period: string;
  progression: { title: string; focus: string }[];
  highlights: string[];
  stack: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface CredentialItem {
  title: string;
  issuer: string;
  year: string;
  type: 'award' | 'certification' | 'education';
  detail?: string;
}
