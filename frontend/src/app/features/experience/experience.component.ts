import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PortfolioService } from '../../core/services/portfolio.service';
import { Experience } from '../../core/models/experience.model';

@Component({
  selector: 'app-experience',
  imports: [CommonModule, RouterLink],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.css'
})
export class ExperienceComponent implements OnInit {
  private readonly portfolioService = inject(PortfolioService);
  experiences = signal<Experience[]>([]);

  ngOnInit(): void {
    this.portfolioService.getExperiences().subscribe(data => this.experiences.set(data));
  }
}
