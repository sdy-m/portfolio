import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../core/services/portfolio.service';
import { Profile } from '../../core/models/profile.model';
import { Experience } from '../../core/models/experience.model';
import { SkillCategory } from '../../core/models/skill.model';

function isIndependentExperience(exp: Experience): boolean {
  if (exp.category) {
    return exp.category === 'independent';
  }
  return /(independent|freelance)/i.test(`${exp.company} ${exp.position} ${exp.period}`);
}

@Component({
  selector: 'app-resume',
  imports: [CommonModule],
  templateUrl: './resume.component.html',
  styleUrl: './resume.component.css'
})
export class ResumeComponent implements OnInit {
  private readonly portfolioService = inject(PortfolioService);

  profile = signal<Profile | null>(null);
  experiences = signal<Experience[]>([]);
  skills = signal<SkillCategory[]>([]);
  employmentHistory = computed(() => this.experiences().filter(exp => !isIndependentExperience(exp)));
  independentExperience = computed(() => this.experiences().filter(exp => isIndependentExperience(exp)));

  ngOnInit(): void {
    this.portfolioService.getProfile().subscribe(p => this.profile.set(p));
    this.portfolioService.getExperiences().subscribe(e => this.experiences.set(e));
    this.portfolioService.getSkills().subscribe(s => this.skills.set(s));
  }

  getSkillNames(cat: SkillCategory): string {
    return cat.skills.map(s => s.name).join(', ');
  }

  printResume() {
    window.print();
  }
}
