import { Component, OnInit, inject, signal, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PortfolioService } from '../../../core/services/portfolio.service';
import { Project } from '../../../core/models/project.model';

@Component({
  selector: 'app-project-detail',
  imports: [CommonModule, RouterLink],
  template: `
    @if (project(); as p) {
      <div class="py-5">
        <div class="container">
          <!-- Back Link -->
          <div class="mb-4">
            <a routerLink="/projects" class="text-decoration-none text-muted small d-inline-flex align-items-center gap-1">
              <i class="bi bi-arrow-left"></i> Back to all projects
            </a>
          </div>

          <!-- Hero / Header -->
          <div class="border-bottom pb-4 mb-5">
            <div class="d-flex align-items-center gap-2 mb-2">
              <span class="badge bg-primary-subtle text-primary border border-primary-subtle px-2 py-1">
                Project {{ p.id }} Case Study
              </span>
              <span class="badge bg-light text-secondary border px-2 py-1">Full-Stack Application</span>
            </div>
            <h1 class="display-5 fw-bold text-dark mb-2">{{ p.title }}</h1>
            <p class="lead text-secondary mb-4">{{ p.subtitle }}</p>

            <div class="d-flex flex-wrap gap-3">
              <a [href]="p.githubUrl" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark rounded-pill px-4">
                <i class="bi bi-github me-1"></i> GitHub Repository
              </a>
              <a [href]="p.liveDemoUrl" target="_blank" rel="noopener noreferrer" class="btn btn-primary rounded-pill px-4">
                <i class="bi bi-box-arrow-up-right me-1"></i> Live Demo
              </a>
            </div>
          </div>

          <div class="row g-5">
            <!-- Main Case Study Content -->
            <div class="col-lg-8">
              <!-- 1. Overview -->
              <section class="mb-5">
                <h3 class="h4 fw-bold text-dark mb-3 d-flex align-items-center gap-2">
                  <i class="bi bi-info-circle text-primary"></i> 1. Project Overview
                </h3>
                <p class="text-secondary lead fs-6 lh-base">{{ p.overview }}</p>
              </section>

              <!-- 2. Architecture -->
              <section class="mb-5">
                <h3 class="h4 fw-bold text-dark mb-3 d-flex align-items-center gap-2">
                  <i class="bi bi-diagram-3 text-primary"></i> 2. Architecture & Design
                </h3>
                <p class="text-secondary mb-3">{{ p.architecture.summary }}</p>

                <div class="code-preview mb-4">
                  <div class="text-secondary mb-2">// System Architecture Flow</div>
                  <div class="text-info fw-bold">[Client Browser] Angular 22 (Standalone Components, RxJS, Bootstrap 5)</div>
                  <div class="ps-3 text-white-50">│  HTTP REST Requests (JSON DTOs)</div>
                  <div class="ps-3 text-white-50">▼</div>
                  <div class="text-warning fw-bold">[Backend API] Spring Boot 3 & Java 21</div>
                  <div class="ps-3 text-white-50">│  Controller Layer (REST Endpoints & Validation)</div>
                  <div class="ps-3 text-white-50">│  Service Layer (Business Logic & Transactions)</div>
                  <div class="ps-3 text-white-50">│  Repository Layer (Spring Data JPA / Hibernate)</div>
                  <div class="ps-3 text-white-50">▼</div>
                  <div class="text-success fw-bold">[Persistence] MySQL 8 (Flyway Versioned Schema)</div>
                </div>

                <div class="row g-3">
                  @for (layer of p.architecture.layers; track layer.layer) {
                    <div class="col-12">
                      <div class="p-3 bg-light rounded-3 border">
                        <div class="d-flex justify-content-between align-items-center mb-1">
                          <strong class="text-dark">{{ layer.layer }}</strong>
                          <span class="badge bg-white text-dark border">{{ layer.tech }}</span>
                        </div>
                        <p class="text-muted small mb-0">{{ layer.details }}</p>
                      </div>
                    </div>
                  }
                </div>
              </section>

              <!-- 3. Main Features -->
              <section class="mb-5">
                <h3 class="h4 fw-bold text-dark mb-3 d-flex align-items-center gap-2">
                  <i class="bi bi-check-circle text-primary"></i> 3. Main Features
                </h3>
                <ul class="list-group list-group-flush border rounded-3">
                  @for (feature of p.mainFeatures; track feature) {
                    <li class="list-group-item d-flex align-items-start gap-2 py-3">
                      <i class="bi bi-check2-circle text-primary fs-5 mt-n1"></i>
                      <span class="text-secondary">{{ feature }}</span>
                    </li>
                  }
                </ul>
              </section>

              <!-- 4. Technical Challenges & Solutions -->
              <section class="mb-5">
                <h3 class="h4 fw-bold text-dark mb-3 d-flex align-items-center gap-2">
                  <i class="bi bi-lightning-charge text-primary"></i> 4. Technical Challenges & Solutions
                </h3>
                <div class="d-flex flex-column gap-3">
                  @for (item of p.technicalChallenges; track item.challenge) {
                    <div class="p-4 bg-white rounded-3 border shadow-sm">
                      <h6 class="fw-bold text-danger mb-2">
                        <i class="bi bi-exclamation-triangle me-1"></i> Challenge:
                      </h6>
                      <p class="text-muted small mb-3">{{ item.challenge }}</p>
                      <h6 class="fw-bold text-success mb-2">
                        <i class="bi bi-lightbulb me-1"></i> Solution:
                      </h6>
                      <p class="text-secondary small mb-0">{{ item.solution }}</p>
                    </div>
                  }
                </div>
              </section>

              <!-- 5. Technical Decisions -->
              <section class="mb-5">
                <h3 class="h4 fw-bold text-dark mb-3 d-flex align-items-center gap-2">
                  <i class="bi bi-signpost-split text-primary"></i> 5. Key Technical Decisions
                </h3>
                <div class="d-flex flex-column gap-2">
                  @for (dec of p.technicalDecisions; track dec) {
                    <div class="p-3 bg-light rounded-3 border d-flex align-items-start gap-2">
                      <i class="bi bi-arrow-right-circle-fill text-primary mt-1"></i>
                      <span class="text-secondary small">{{ dec }}</span>
                    </div>
                  }
                </div>
              </section>

              <!-- 6. Lessons Learned -->
              <section class="mb-5">
                <h3 class="h4 fw-bold text-dark mb-3 d-flex align-items-center gap-2">
                  <i class="bi bi-mortarboard text-primary"></i> 6. Lessons Learned
                </h3>
                <div class="d-flex flex-column gap-2">
                  @for (lesson of p.lessonsLearned; track lesson) {
                    <div class="p-3 bg-success-subtle text-success-emphasis rounded-3 border border-success-subtle d-flex align-items-start gap-2">
                      <i class="bi bi-check-lg mt-1"></i>
                      <span class="small">{{ lesson }}</span>
                    </div>
                  }
                </div>
              </section>
            </div>

            <!-- Sidebar -->
            <div class="col-lg-4">
              <div class="sticky-top" style="top: 5rem;">
                <div class="custom-card p-4 mb-4">
                  <h5 class="fw-bold text-dark mb-3">Technology Stack</h5>
                  <div class="d-flex flex-wrap gap-2">
                    @for (tech of p.technologyStack; track tech) {
                      <span class="tech-badge">{{ tech }}</span>
                    }
                  </div>
                </div>

                <div class="custom-card p-4">
                  <h5 class="fw-bold text-dark mb-3">Project Metadata</h5>
                  <div class="d-flex flex-column gap-3 small">
                    <div>
                      <span class="text-muted d-block">Role</span>
                      <strong class="text-dark">Sole Full-Stack Developer</strong>
                    </div>
                    <div>
                      <span class="text-muted d-block">Architecture</span>
                      <strong class="text-dark">Decoupled RESTful Single Page App</strong>
                    </div>
                    <div>
                      <span class="text-muted d-block">Status</span>
                      <span class="badge bg-primary-subtle text-primary">Phase 1 Complete (Angular 22 UI)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    } @else {
      <div class="container py-5 text-center">
        <div class="spinner-border text-primary" role="status">
          <span class="visually-hidden">Loading project...</span>
        </div>
      </div>
    }
  `
})
export class ProjectDetailComponent implements OnInit {
  private readonly portfolioService = inject(PortfolioService);

  slug = input<string>('developer-portfolio');
  project = signal<Project | null>(null);

  ngOnInit(): void {
    const slugValue = this.slug() || 'developer-portfolio';
    this.portfolioService.getProjectBySlug(slugValue).subscribe(p => {
      if (p) {
        this.project.set(p);
      }
    });
  }
}

