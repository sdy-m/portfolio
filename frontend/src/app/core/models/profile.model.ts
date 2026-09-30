export interface ProfileAbout {
  currentRole: string;
  experienceYears: string;
  bio: string;
  careerDirection: string;
  currentlyLearning: string[];
  goals: string[];
}

export interface ProfileContact {
  email: string;
  location: string;
  github: string;
  linkedin: string;
}

export interface Profile {
  name: string;
  title: string;
  tagline: string;
  shortIntroduction: string;
  about: ProfileAbout;
  contact: ProfileContact;
  resumeUrl: string;
}

