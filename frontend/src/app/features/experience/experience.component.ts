import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PortfolioService } from '../../core/services/portfolio.service';
import { Experience } from '../../core/models/experience.model';

@Component({
  selector: 'app-experience',
  imports: [CommonModule, RouterLink],
  template: `
    <div class="py-5">
      <div class="container">
        <!-- Header -->
        <div class="mb-5 pb-3 border-bottom d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3">
          <div>
            <h1 class="section-title display-5 mb-2">Work Experience</h1>
            <p class="section-subtitle mb-0">Professional software engineering roles, key responsibilities, and delivered impact</p>
          </div>
          <a routerLink="/resume" class="btn btn-outline-primary btn-sm align-self-start align-self-md-auto">
            <i class="bi bi-file-earmark-arrow-down me-1"></i> View Full Resume
          </a>
        </div>

        <!-- Experience Timeline -->
        <div class="row">
          <div class="col-lg-10 mx-auto">
            <div class="timeline">
              @for (exp of experiences(); track exp.id) {
                <div class="timeline-item">
                  <div class="timeline-marker"></div>
                  <div class="custom-card p-4 p-md-4">
                    <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-start mb-2 gap-1">
                      <div>
                        <h4 class="h5 fw-bold text-dark mb-0">{{ exp.position }}</h4>
                        <div class="text-primary fw-semibold fs-6">{{ exp.company }}</div>
                      </div>
                      <span class="badge bg-light text-secondary border px-3 py-2 rounded-pill small">
                        <i class="bi bi-calendar3 me-1"></i> {{ exp.period }}
                      </span>
                    </div>

                    <div class="text-muted small mb-3">
                      <i class="bi bi-geo-alt me-1"></i> {{ exp.location }}
                    </div>

                    <h6 class="fw-semibold text-dark small text-uppercase tracking-wider mb-2">Key Responsibilities:</h6>
                    <ul class="mb-4 d-flex flex-column gap-2 text-secondary ps-3 small">
                      @for (resp of exp.responsibilities; track resp) {
                        <li>{{ resp }}</li>
                      }
                    </ul>

                    <h6 class="fw-semibold text-dark small text-uppercase tracking-wider mb-2">Technologies Used:</h6>
                    <div class="d-flex flex-wrap gap-2">
                      @for (tech of exp.technologies; track tech) {
                        <span class="tech-badge">{{ tech }}</span>
                      }
                    </div>
                  </div>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ExperienceComponent implements OnInit {
  private readonly portfolioService = inject(PortfolioService);
  experiences = signal<Experience[]>([]);

  ngOnInit(): void {
    this.portfolioService.getExperiences().subscribe(data => this.experiences.set(data));
  }
}

