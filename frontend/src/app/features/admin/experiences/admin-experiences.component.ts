import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AdminApiService } from '../../../core/services/admin-api.service';
import { PortfolioService } from '../../../core/services/portfolio.service';
import { Experience } from '../../../core/models/experience.model';
import { ExperiencePayload } from '../../../core/models/admin.model';
import { apiErrorMessage, fromCsv, fromLines, isInvalid, toLines } from '../../../core/utils/form-utils';

@Component({
  selector: 'app-admin-experiences',
  imports: [ReactiveFormsModule],
  templateUrl: './admin-experiences.component.html'
})
export class AdminExperiencesComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly api = inject(AdminApiService);
  private readonly portfolio = inject(PortfolioService);

  readonly experiences = signal<Experience[]>([]);
  readonly loading = signal(true);
  readonly saving = signal(false);
  readonly error = signal<string | null>(null);
  readonly notice = signal<string | null>(null);
  /** `null` = form closed, `'new'` = creating, otherwise the id being edited. */
  readonly editing = signal<string | 'new' | null>(null);

  readonly form = this.fb.nonNullable.group({
    company: ['', [Validators.required, Validators.maxLength(255)]],
    position: ['', [Validators.required, Validators.maxLength(255)]],
    period: ['', [Validators.required, Validators.maxLength(100)]],
    location: ['', [Validators.required, Validators.maxLength(255)]],
    responsibilities: [''],
    technologies: [''],
    displayOrder: this.fb.control<number | null>(null, [Validators.min(0)])
  });

  protected readonly isInvalid = isInvalid;

  ngOnInit(): void {
    this.load();
  }

  startCreate(): void {
    this.form.reset({ company: '', position: '', period: '', location: '', responsibilities: '', technologies: '', displayOrder: null });
    this.editing.set('new');
    this.clearMessages();
  }

  startEdit(item: Experience): void {
    this.form.reset({
      company: item.company,
      position: item.position,
      period: item.period,
      location: item.location,
      responsibilities: toLines(item.responsibilities),
      technologies: item.technologies.join(', '),
      displayOrder: item.displayOrder ?? null
    });
    this.editing.set(item.id);
    this.clearMessages();
  }

  cancel(): void {
    this.editing.set(null);
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const payload: ExperiencePayload = {
      company: raw.company.trim(),
      position: raw.position.trim(),
      period: raw.period.trim(),
      location: raw.location.trim(),
      responsibilities: fromLines(raw.responsibilities),
      technologies: fromCsv(raw.technologies),
      displayOrder: raw.displayOrder
    };
    const id = this.editing();
    const request = id && id !== 'new' ? this.api.updateExperience(id, payload) : this.api.createExperience(payload);

    this.saving.set(true);
    this.clearMessages();
    request.subscribe({
      next: () => {
        this.saving.set(false);
        this.editing.set(null);
        this.notice.set('Experience saved.');
        this.load();
      },
      error: err => {
        this.saving.set(false);
        this.error.set(apiErrorMessage(err));
      }
    });
  }

  remove(item: Experience): void {
    if (!confirm(`Delete the role "${item.position}" at ${item.company}?`)) {
      return;
    }
    this.clearMessages();
    this.api.deleteExperience(item.id).subscribe({
      next: () => {
        this.notice.set('Experience deleted.');
        this.load();
      },
      error: err => this.error.set(apiErrorMessage(err))
    });
  }

  private load(): void {
    this.portfolio.getExperiences().subscribe({
      next: items => {
        this.experiences.set(items);
        this.loading.set(false);
      },
      error: err => {
        this.error.set(apiErrorMessage(err, 'Unable to load experience.'));
        this.loading.set(false);
      }
    });
  }

  private clearMessages(): void {
    this.error.set(null);
    this.notice.set(null);
  }
}
