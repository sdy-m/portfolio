import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PortfolioService } from '../../core/services/portfolio.service';
import { Experience } from '../../core/models/experience.model';

function isIndependentExperience(exp: Experience): boolean {
  if (exp.category) {
    return exp.category === 'independent';
  }
  return /(independent|freelance)/i.test(`${exp.company} ${exp.position} ${exp.period}`);
}

@Component({
  selector: 'app-experience',
  imports: [CommonModule, RouterLink],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.css'
})
export class ExperienceComponent implements OnInit {
  private readonly portfolioService = inject(PortfolioService);
  experiences = signal<Experience[]>([]);
  employmentHistory = computed(() => this.experiences().filter(exp => !isIndependentExperience(exp)));
  independentExperience = computed(() => this.experiences().filter(exp => isIndependentExperience(exp)));

  ngOnInit(): void {
    this.portfolioService.getExperiences().subscribe(data => this.experiences.set(data));
  }
}
