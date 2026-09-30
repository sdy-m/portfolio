import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PortfolioService } from '../../core/services/portfolio.service';
import { Project } from '../../core/models/project.model';

@Component({
  selector: 'app-projects',
  imports: [CommonModule, RouterLink],
  template: `
    <div class="py-5">
      <div class="container">
        <!-- Header -->
        <div class="mb-5 pb-3 border-bottom">
          <h1 class="section-title display-5 mb-2">Projects</h1>
          <p class="section-subtitle mb-0">Full-stack software engineering projects and technical case studies</p>
        </div>

        <div class="row g-4">
          @for (project of projects(); track project.id) {
            <div class="col-lg-12">
              <div class="custom-card p-4 p-md-5">
                <div class="row align-items-center g-4">
                  <div class="col-lg-8">
                    <div class="d-flex align-items-center gap-2 mb-2">
                      <span class="badge bg-primary-subtle text-primary border border-primary-subtle px-2 py-1">
                        Project {{ project.id }}
                      </span>
                      @if (project.featured) {
                        <span class="badge bg-warning-subtle text-dark border border-warning-subtle px-2 py-1">
                          <i class="bi bi-star-fill text-warning me-1"></i> Featured
                        </span>
                      }
                      <span class="badge bg-light text-secondary border px-2 py-1">Full-Stack Application</span>
                    </div>

                    <h2 class="h3 fw-bold text-dark mb-2">{{ project.title }}</h2>
                    <h5 class="text-secondary fw-normal mb-3">{{ project.subtitle }}</h5>
                    <p class="text-muted mb-4 lead fs-6">{{ project.shortDescription }}</p>

                    <div class="d-flex flex-wrap gap-2 mb-4">
                      @for (tech of project.technologyStack; track tech) {
                        <span class="tech-badge">{{ tech }}</span>
                      }
                    </div>

                    <div class="d-flex flex-wrap gap-3">
                      <a [routerLink]="['/projects', project.slug]" class="btn btn-primary px-4 py-2 rounded-3">
                        <i class="bi bi-journal-text me-1"></i> Read Case Study
                      </a>
                      <a [href]="project.githubUrl" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark px-4 py-2 rounded-3">
                        <i class="bi bi-github me-1"></i> GitHub Repo
                      </a>
                    </div>
                  </div>

                  <div class="col-lg-4">
                    <div class="p-3 bg-light rounded-3 border">
                      <h6 class="fw-bold text-dark mb-2 d-flex align-items-center gap-2">
                        <i class="bi bi-cpu text-primary"></i> Key Architecture
                      </h6>
                      <p class="text-muted small mb-3">{{ project.architecture.summary }}</p>
                      <div class="d-flex flex-column gap-2 small">
                        @for (layer of project.architecture.layers; track layer.layer) {
                          <div class="border-start border-primary border-3 ps-2">
                            <strong class="d-block text-dark">{{ layer.layer }}</strong>
                            <span class="text-muted">{{ layer.tech }}</span>
                          </div>
                        }
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          }
        </div>

        <!-- Note about upcoming projects -->
        <div class="mt-5 p-4 rounded-3 bg-light border text-center text-muted small">
          <i class="bi bi-hourglass-split text-secondary me-1"></i>
          Additional enterprise full-stack project case studies (Employee Management System & AI Admin Assistant) are in active planning.
        </div>
      </div>
    </div>
  `
})
export class ProjectsComponent implements OnInit {
  private readonly portfolioService = inject(PortfolioService);
  projects = signal<Project[]>([]);

  ngOnInit(): void {
    this.portfolioService.getProjects().subscribe(data => this.projects.set(data));
  }
}

