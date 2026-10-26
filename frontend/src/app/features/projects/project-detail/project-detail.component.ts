import { Component, OnInit, inject, signal, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PortfolioService } from '../../../core/services/portfolio.service';
import { Project } from '../../../core/models/project.model';

@Component({
  selector: 'app-project-detail',
  imports: [CommonModule, RouterLink],
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.css'
})
export class ProjectDetailComponent implements OnInit {
  private readonly portfolioService = inject(PortfolioService);

  slug = input<string>('developer-portfolio');
  project = signal<Project | null>(null);
  notFound = signal(false);

  ngOnInit(): void {
    const slugValue = this.slug() || 'developer-portfolio';
    this.portfolioService.getProjectBySlug(slugValue).subscribe({
      next: p => (p ? this.project.set(p) : this.notFound.set(true)),
      error: () => this.notFound.set(false)
    });
  }
}
