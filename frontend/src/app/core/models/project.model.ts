export interface ArchitectureLayer {
  layer: string;
  tech: string;
  details: string;
}

export interface ProjectArchitecture {
  summary: string;
  layers: ArchitectureLayer[];
}

export interface TechnicalChallenge {
  challenge: string;
  solution: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  featured: boolean;
  overview: string;
  technologyStack: string[];
  architecture: ProjectArchitecture;
  mainFeatures: string[];
  technicalChallenges: TechnicalChallenge[];
  technicalDecisions: string[];
  lessonsLearned: string[];
  githubUrl: string;
  liveDemoUrl: string;
  docsUrl?: string;
  displayOrder?: number;
}

