import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../core/services/portfolio.service';
import { Profile } from '../../core/models/profile.model';
import { Experience } from '../../core/models/experience.model';
import { SkillCategory } from '../../core/models/skill.model';

@Component({
  selector: 'app-resume',
  imports: [CommonModule],
  templateUrl: './resume.component.html',
  styles: [`
    @media print {
      body * {
        visibility: hidden;
      }
      #resume-sheet, #resume-sheet * {
        visibility: visible;
      }
      #resume-sheet {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        border: none !important;
        box-shadow: none !important;
      }
    }
  `]
})
export class ResumeComponent implements OnInit {
  private readonly portfolioService = inject(PortfolioService);

  profile = signal<Profile | null>(null);
  experiences = signal<Experience[]>([]);
  skills = signal<SkillCategory[]>([]);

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

