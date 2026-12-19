import { Profile } from './profile.model';

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  tokenType: string;
  expiresAt: string;
  username: string;
}

export interface AdminSkill {
  name: string;
  highlight: boolean;
}

export interface AdminSkillCategory {
  id: string;
  name: string;
  description: string | null;
  displayOrder: number;
  skills: AdminSkill[];
}

export interface SkillCategoryPayload {
  name: string;
  description: string;
  skills: AdminSkill[];
  displayOrder: number | null;
}

export interface AdminMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface ExperiencePayload {
  company: string;
  position: string;
  period: string;
  location: string;
  responsibilities: string[];
  technologies: string[];
  displayOrder: number | null;
}

export interface ProjectPayload {
  slug: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  featured: boolean;
  overview: string;
  technologyStack: string[];
  architecture: {
    summary: string;
    layers: { layer: string; tech: string; details: string }[];
  };
  mainFeatures: string[];
  technicalChallenges: { challenge: string; solution: string }[];
  technicalDecisions: string[];
  lessonsLearned: string[];
  githubUrl: string;
  liveDemoUrl: string;
  docsUrl?: string;
  displayOrder: number | null;
}

export type ProfilePayload = Profile;
