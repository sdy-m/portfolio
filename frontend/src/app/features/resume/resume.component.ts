import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../core/services/portfolio.service';
import { Profile } from '../../core/models/profile.model';
import { Experience } from '../../core/models/experience.model';
import { SkillCategory } from '../../core/models/skill.model';

@Component({
  selector: 'app-resume',
  imports: [CommonModule],
  template: `
    <div class="py-5">
      <div class="container">
        <!-- Header & Action Controls -->
        <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4 pb-3 border-bottom">
          <div>
            <h1 class="section-title display-5 mb-1">Resume / Curriculum Vitae</h1>
            <p class="section-subtitle mb-0">Viewable overview of professional history and technical qualifications</p>
          </div>
          <div class="d-flex gap-2">
            <button (click)="printResume()" class="btn btn-outline-secondary btn-sm px-3">
              <i class="bi bi-printer me-1"></i> Print / Save as PDF
            </button>
            <a href="data/sample-resume.pdf" download="Alex_Tan_Resume.pdf" class="btn btn-primary btn-sm px-3">
              <i class="bi bi-download me-1"></i> Download CV (PDF)
            </a>
          </div>
        </div>

        <!-- Printable / Viewable CV Sheet -->
        <div class="custom-card p-4 p-md-5 bg-white shadow-sm" id="resume-sheet">
          <!-- Top Header -->
          <div class="border-bottom pb-4 mb-4">
            <h2 class="display-6 fw-bold text-dark mb-1">{{ profile()?.name || 'Alex Developer' }}</h2>
            <h4 class="h5 text-primary mb-3">{{ profile()?.title || 'Software Developer' }}</h4>
            <div class="d-flex flex-wrap gap-4 text-muted small">
              <span><i class="bi bi-envelope me-1 text-secondary"></i> {{ profile()?.contact?.email }}</span>
              <span><i class="bi bi-geo-alt me-1 text-secondary"></i> {{ profile()?.contact?.location }}</span>
              <span><i class="bi bi-linkedin me-1 text-secondary"></i> LinkedIn Profile</span>
              <span><i class="bi bi-github me-1 text-secondary"></i> GitHub Profile</span>
            </div>
          </div>

          <!-- Professional Summary -->
          <section class="mb-4">
            <h5 class="fw-bold text-dark text-uppercase tracking-wider border-bottom pb-2 mb-3">
              Professional Summary
            </h5>
            <p class="text-secondary small lh-base mb-0">
              {{ profile()?.about?.bio }}
            </p>
          </section>

          <!-- Technical Skills -->
          <section class="mb-4">
            <h5 class="fw-bold text-dark text-uppercase tracking-wider border-bottom pb-2 mb-3">
              Technical Core Competencies
            </h5>
            <div class="row g-2 small">
              @for (cat of skills(); track cat.category) {
                <div class="col-md-6">
                  <strong class="text-dark">{{ cat.category }}:</strong>
                  <span class="text-secondary ms-1">
                    {{ getSkillNames(cat) }}
                  </span>
                </div>
              }
            </div>
          </section>

          <!-- Work Experience -->
          <section class="mb-4">
            <h5 class="fw-bold text-dark text-uppercase tracking-wider border-bottom pb-2 mb-3">
              Professional Experience
            </h5>
            <div class="d-flex flex-column gap-4">
              @for (exp of experiences(); track exp.id) {
                <div>
                  <div class="d-flex justify-content-between align-items-baseline mb-1">
                    <div>
                      <strong class="text-dark fs-6">{{ exp.position }}</strong>
                      <span class="text-muted"> — {{ exp.company }}</span>
                    </div>
                    <span class="text-secondary small fw-medium">{{ exp.period }}</span>
                  </div>
                  <ul class="text-secondary small ps-3 mb-2">
                    @for (resp of exp.responsibilities; track resp) {
                      <li class="mb-1">{{ resp }}</li>
                    }
                  </ul>
                  <div class="text-muted small">
                    <em class="text-dark">Key Technologies:</em> {{ exp.technologies.join(', ') }}
                  </div>
                </div>
              }
            </div>
          </section>

          <!-- Education -->
          <section class="mb-4">
            <h5 class="fw-bold text-dark text-uppercase tracking-wider border-bottom pb-2 mb-3">
              Education
            </h5>
            <div class="d-flex flex-column gap-3">
              <div>
                <div class="d-flex justify-content-between align-items-baseline">
                  <strong class="text-dark">Bachelor of Computer Science (Hons)</strong>
                  <span class="text-secondary small fw-medium">May 2014</span>
                </div>
                <div class="text-muted small">Universiti Teknologi MARA (UiTM), Dungun, Terengganu (2011 – 2013)</div>
              </div>
              <div>
                <div class="d-flex justify-content-between align-items-baseline">
                  <strong class="text-dark">Diploma in Computer Science</strong>
                  <span class="text-secondary small fw-medium">October 2011</span>
                </div>
                <div class="text-muted small">Universiti Teknologi MARA (UiTM), Machang, Kelantan (2008 – 2011)</div>
              </div>
            </div>
          </section>

          <!-- References -->
          <section>
            <h5 class="fw-bold text-dark text-uppercase tracking-wider border-bottom pb-2 mb-3">
              References
            </h5>
            <p class="text-secondary small mb-0">
              Professional references from Bestinet Sdn Bhd and Ingeniworks Sdn Bhd are available upon request.
            </p>
          </section>
        </div>
      </div>
    </div>
  `,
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

