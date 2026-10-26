import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../core/services/portfolio.service';
import { Profile } from '../../core/models/profile.model';
import { Project } from '../../core/models/project.model';
import { Experience } from '../../core/models/experience.model';

@Component({
  selector: 'app-home',
  imports: [RouterLink, CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  private readonly portfolioService = inject(PortfolioService);

  profile = signal<Profile | null>(null);
  featuredProject = signal<Project | null>(null);
  experiences = signal<Experience[]>([]);

  ngOnInit(): void {
    this.portfolioService.getProfile().subscribe(data => this.profile.set(data));
    this.portfolioService.getProjects().subscribe(projects => {
      const featured = projects.find(p => p.featured) || projects[0] || null;
      this.featuredProject.set(featured);
    });
    this.portfolioService.getExperiences().subscribe(data => this.experiences.set(data));
  }
}
