export interface Experience {
  id: string;
  company: string;
  position: string;
  period: string;
  location: string;
  responsibilities: string[];
  technologies: string[];
  displayOrder?: number;
  category?: 'employment' | 'independent';
}

