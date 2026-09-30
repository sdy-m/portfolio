import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../core/services/portfolio.service';
import { SkillCategory } from '../../core/models/skill.model';

@Component({
  selector: 'app-skills',
  imports: [CommonModule],
  template: `
    <div class="py-5">
      <div class="container">
        <!-- Header -->
        <div class="mb-5 pb-3 border-bottom">
          <h1 class="section-title display-5 mb-2">Technical Skills</h1>
          <p class="section-subtitle mb-0">Core technical proficiencies grouped by domain and practical application</p>
        </div>

        <div class="row g-4">
          @for (category of skillCategories(); track category.category) {
            <div class="col-md-6 col-lg-4">
              <div class="custom-card p-4 h-100 d-flex flex-column">
                <div class="d-flex align-items-center gap-2 mb-2">
                  <div class="bg-primary bg-opacity-10 text-primary p-2 rounded-3">
                    @switch (category.category) {
                      @case ('Frontend') { <i class="bi bi-window-sidebar fs-5"></i> }
                      @case ('Backend') { <i class="bi bi-hdd-network fs-5"></i> }
                      @case ('Database') { <i class="bi bi-database fs-5"></i> }
                      @case ('Tools') { <i class="bi bi-tools fs-5"></i> }
                      @default { <i class="bi bi-layers fs-5"></i> }
                    }
                  </div>
                  <h4 class="h5 fw-bold text-dark mb-0">{{ category.category }}</h4>
                </div>

                <p class="text-muted small mb-3">{{ category.description }}</p>

                <div class="d-flex flex-wrap gap-2 mt-auto">
                  @for (skill of category.skills; track skill.name) {
                    <span class="tech-badge" [class.highlight]="skill.highlight">
                      @if (skill.highlight) {
                        <i class="bi bi-star-fill text-warning me-1 small"></i>
                      }
                      {{ skill.name }}
                    </span>
                  }
                </div>
              </div>
            </div>
          }
        </div>

        <!-- Note on Skills -->
        <div class="mt-5 p-4 rounded-3 bg-light border text-muted small d-flex align-items-center gap-3">
          <i class="bi bi-info-circle text-primary fs-4"></i>
          <div>
            <strong>Philosophy:</strong> This list reflects technologies with which I have practical hands-on experience and can discuss architectural trade-offs, debugging, and implementation details in an interview setting.
          </div>
        </div>
      </div>
    </div>
  `
})
export class SkillsComponent implements OnInit {
  private readonly portfolioService = inject(PortfolioService);
  skillCategories = signal<SkillCategory[]>([]);

  ngOnInit(): void {
    this.portfolioService.getSkills().subscribe(data => this.skillCategories.set(data));
  }
}

