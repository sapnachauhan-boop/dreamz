export interface PersonalDetails {
  fullName: string;
  title: string;
  location: string;
  primaryEmail: string;
  academicEmail: string;
  phone: string;
  linkedIn: string;
  trailheadUrl: string;
  githubUrl?: string;
  headline: string;
  subheadline: string;
  bio: string;
  trailheadPoints: number;
  certificationsCount: number;
  trailheadRank: string;
  badgesCount: number;
  superbadgesCount: number;
}

export interface ExpertiseArea {
  id: string;
  title: string;
  iconName: string;
  summary: string;
  details: string[];
  technologies: string[];
  codeSnippet?: {
    language: string;
    code: string;
    caption: string;
  };
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  credentialId: string;
  issueDate: string;
  category: 'Developer' | 'Admin' | 'App Builder' | 'Associate';
  skillsCovered: string[];
  verificationUrl: string;
  iconType: 'developer' | 'admin' | 'appBuilder' | 'associate';
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  isCurrent: boolean;
  type: 'Education & Mentorship' | 'Salesforce Engineering' | 'IT Infrastructure';
  highlights: string[];
  technologies: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Apex & LWC' | 'Flow & Automation' | 'Data & Security' | 'Salesforce Education';
  description: string;
  businessImpact: string;
  keyFeatures: string[];
  techStack: string[];
  architectureNotes?: string;
}

export interface TeachingMetric {
  label: string;
  value: string;
  description: string;
  icon: string;
}

export interface CurriculumTopic {
  module: string;
  duration: string;
  learningOutcomes: string[];
  handsOnLab: string;
}

export interface DetailedCourseModule {
  id: string;
  moduleNumber: number;
  title: string;
  track: 'Developer' | 'Admin' | 'AI & Automation' | 'Architect';
  level: 'Fundamentals' | 'Intermediate' | 'Advanced' | 'Enterprise Mastery';
  durationWeeks: string;
  hours: number;
  tagline: string;
  keyTopics: string[];
  handsOnLab: string;
  capstoneProject?: string;
  certAlignment: string[];
  prerequisites: string[];
  keyTools: string[];
  sampleCodeSnippet?: {
    language: string;
    caption: string;
    code: string;
  };
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'astro';
  text: string;
  timestamp: string;
  codeSnippet?: {
    language: string;
    code: string;
  };
  suggestedPrompts?: string[];
  actionLink?: {
    label: string;
    actionType: 'navigate' | 'external' | 'copy';
    target: string;
  };
}
