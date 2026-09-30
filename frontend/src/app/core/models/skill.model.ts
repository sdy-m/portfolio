export interface SkillItem {
  name: string;
  highlight: boolean;
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: SkillItem[];
}

