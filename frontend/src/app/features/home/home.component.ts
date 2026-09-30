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
  template: `
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-8">
            <div class="d-inline-flex align-items-center gap-2 px-3 py-1 mb-3 rounded-pill bg-primary bg-opacity-10 text-primary fw-medium small">
              <span class="spinner-grow spinner-grow-sm text-primary" role="status"></span>
              Open to Software Developer Roles
            </div>
            <h1 class="display-4 fw-bold text-dark mb-2">
              Hi, I'm <span class="text-primary">{{ profile()?.name || 'Alex Developer' }}</span>
            </h1>
            <h2 class="h3 fw-semibold text-secondary mb-3">
              {{ profile()?.title || 'Software Developer' }}
            </h2>
            <div class="d-flex flex-wrap gap-2 mb-4">
              <span class="tech-badge highlight"><i class="bi bi-filetype-java"></i> Java 21</span>
              <span class="tech-badge highlight"><i class="bi bi-box-seam"></i> Spring Boot 3</span>
              <span class="tech-badge highlight"><i class="bi bi-lightning-charge"></i> Angular 22</span>
              <span class="tech-badge highlight"><i class="bi bi-database"></i> MySQL 8</span>
              <span class="tech-badge"><i class="bi bi-gear"></i> REST APIs</span>
            </div>
            <p class="lead text-muted mb-4 col-xl-10">
              {{ profile()?.shortIntroduction }}
            </p>
            <div class="d-flex flex-wrap gap-3">
              <a routerLink="/projects" class="btn btn-primary btn-lg px-4 rounded-3 shadow-sm">
                <i class="bi bi-folder-check me-2"></i>View Projects
              </a>
              <a routerLink="/resume" class="btn btn-outline-dark btn-lg px-4 rounded-3">
                <i class="bi bi-file-earmark-person me-2"></i>Download Resume
              </a>
              <a routerLink="/contact" class="btn btn-light btn-lg px-4 rounded-3 border">
                <i class="bi bi-chat-dots me-2"></i>Get in Touch
              </a>
            </div>
          </div>
          <div class="col-lg-4 d-none d-lg-block text-center">
            <div class="p-4 bg-white rounded-4 border shadow-sm text-start">
              <div class="d-flex align-items-center gap-3 mb-3 border-bottom pb-3">
                <div class="bg-primary text-white rounded-circle p-3 d-flex align-items-center justify-content-center" style="width: 54px; height: 54px;">
                  <i class="bi bi-terminal-fill fs-4"></i>
                </div>
                <div>
                  <h6 class="mb-0 fw-bold">Full-Stack Craftsmanship</h6>
                  <small class="text-muted">Clean architecture & testable code</small>
                </div>
              </div>
              <ul class="list-unstyled mb-0 d-flex flex-column gap-2 text-muted small">
                <li><i class="bi bi-check2-circle text-success me-2"></i>Decoupled REST API contracts</li>
                <li><i class="bi bi-check2-circle text-success me-2"></i>Spring Boot 3 + Java 21 backend</li>
                <li><i class="bi bi-check2-circle text-success me-2"></i>Angular 22 standalone components</li>
                <li><i class="bi bi-check2-circle text-success me-2"></i>Flyway version-controlled migrations</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Projects Teaser (Project 1) -->
    <section class="py-5 bg-white border-bottom">
      <div class="container">
        <div class="d-flex justify-content-between align-items-end mb-4">
          <div>
            <h3 class="section-title mb-1">Featured Project Case Study</h3>
            <p class="section-subtitle mb-0">Practical demonstration of clean full-stack architecture</p>
          </div>
          <a routerLink="/projects" class="btn btn-outline-primary btn-sm">
            View All Projects <i class="bi bi-arrow-right ms-1"></i>
          </a>
        </div>

        @if (featuredProject(); as project) {
          <div class="custom-card p-4 p-md-5">
            <div class="row align-items-center g-4">
              <div class="col-lg-7">
                <div class="d-flex align-items-center gap-2 mb-2">
                  <span class="badge bg-primary-subtle text-primary border border-primary-subtle px-2 py-1">Featured • Project 1</span>
                  <span class="badge bg-secondary-subtle text-secondary px-2 py-1">Full-Stack Application</span>
                </div>
                <h4 class="fw-bold text-dark mb-2">{{ project.title }}</h4>
                <p class="text-muted mb-3">{{ project.shortDescription }}</p>
                <div class="d-flex flex-wrap gap-2 mb-4">
                  @for (tech of project.technologyStack.slice(0, 6); track tech) {
                    <span class="tech-badge">{{ tech }}</span>
                  }
                  @if (project.technologyStack.length > 6) {
                    <span class="tech-badge">+{{ project.technologyStack.length - 6 }} more</span>
                  }
                </div>
                <div class="d-flex gap-3">
                  <a [routerLink]="['/projects', project.slug]" class="btn btn-primary">
                    Read Complete Case Study <i class="bi bi-arrow-right ms-1"></i>
                  </a>
                  <a [href]="project.githubUrl" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark">
                    <i class="bi bi-github me-1"></i> Repository
                  </a>
                </div>
              </div>
              <div class="col-lg-5">
                <div class="code-preview shadow-sm">
                  <div class="text-secondary mb-2">// High-Level Architecture Flow</div>
                  <div class="text-info fw-bold">Angular 22 (Client Browser)</div>
                  <div class="ps-3 text-white-50">↓ REST API (JSON / DTOs)</div>
                  <div class="text-warning fw-bold">Spring Boot 3 (Java 21)</div>
                  <div class="ps-3 text-white-50">↓ Controller → Service → Repository</div>
                  <div class="text-success fw-bold">MySQL 8 (Flyway Versioned Schema)</div>
                </div>
              </div>
            </div>
          </div>
        }
      </div>
    </section>

    <!-- Experience Summary Teaser -->
    <section class="py-5 bg-light">
      <div class="container">
        <div class="d-flex justify-content-between align-items-end mb-4">
          <div>
            <h3 class="section-title mb-1">Experience Overview</h3>
            <p class="section-subtitle mb-0">Track record of building software applications</p>
          </div>
          <a routerLink="/experience" class="btn btn-outline-primary btn-sm">
            View Detailed Timeline <i class="bi bi-arrow-right ms-1"></i>
          </a>
        </div>

        <div class="row g-4">
          @for (exp of experiences(); track exp.id) {
            <div class="col-md-6">
              <div class="custom-card p-4 h-100">
                <div class="d-flex justify-content-between align-items-start mb-2">
                  <h5 class="fw-bold text-dark mb-0">{{ exp.position }}</h5>
                  <span class="badge bg-light text-dark border">{{ exp.period }}</span>
                </div>
                <div class="text-primary fw-medium mb-3">{{ exp.company }}</div>
                <p class="text-muted small mb-3">
                  {{ exp.responsibilities[0] }}
                </p>
                <div class="d-flex flex-wrap gap-1 mt-auto">
                  @for (t of exp.technologies.slice(0, 4); track t) {
                    <span class="badge bg-white text-secondary border">{{ t }}</span>
                  }
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- Connect / Quick Contact Banner -->
    <section class="py-5 bg-white border-top">
      <div class="container text-center py-3">
        <h3 class="fw-bold text-dark mb-2">Let's Connect</h3>
        <p class="text-muted mb-4 col-md-6 mx-auto">
          Interested in discussing full-stack development, job opportunities, or reviewing technical work?
        </p>
        <div class="d-flex justify-content-center gap-3">
          <a routerLink="/contact" class="btn btn-primary px-4 py-2 rounded-3">
            <i class="bi bi-send me-1"></i> Send a Message
          </a>
          <a [href]="profile()?.contact?.linkedin || 'https://linkedin.com'" target="_blank" rel="noopener noreferrer" class="btn btn-outline-primary px-4 py-2 rounded-3">
            <i class="bi bi-linkedin me-1"></i> LinkedIn
          </a>
          <a [href]="profile()?.contact?.github || 'https://github.com'" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark px-4 py-2 rounded-3">
            <i class="bi bi-github me-1"></i> GitHub
          </a>
        </div>
      </div>
    </section>
  `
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

