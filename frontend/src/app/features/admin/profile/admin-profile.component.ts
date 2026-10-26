import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AdminApiService } from '../../../core/services/admin-api.service';
import { PortfolioService } from '../../../core/services/portfolio.service';
import { Profile } from '../../../core/models/profile.model';
import { apiErrorMessage, fromLines, isInvalid, toLines } from '../../../core/utils/form-utils';

// Accepts empty, http(s) URLs or relative paths; mirrors the server-side rule.
const URL_PATTERN = /^(https?:\/\/\S+|[^:\s]+)?$/;

@Component({
  selector: 'app-admin-profile',
  imports: [ReactiveFormsModule],
  templateUrl: './admin-profile.component.html'
})
export class AdminProfileComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly api = inject(AdminApiService);
  private readonly portfolio = inject(PortfolioService);

  readonly loading = signal(true);
  readonly saving = signal(false);
  readonly error = signal<string | null>(null);
  readonly notice = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(150)]],
    title: ['', [Validators.required, Validators.maxLength(150)]],
    tagline: ['', [Validators.required, Validators.maxLength(255)]],
    shortIntroduction: ['', [Validators.required, Validators.maxLength(5000)]],
    currentRole: ['', [Validators.required, Validators.maxLength(255)]],
    experienceYears: ['', [Validators.required, Validators.maxLength(20)]],
    bio: ['', [Validators.required, Validators.maxLength(10000)]],
    careerDirection: ['', [Validators.required, Validators.maxLength(5000)]],
    currentlyLearning: [''],
    goals: [''],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(255)]],
    location: ['', [Validators.required, Validators.maxLength(255)]],
    github: ['', [Validators.maxLength(255), Validators.pattern(URL_PATTERN)]],
    linkedin: ['', [Validators.maxLength(255), Validators.pattern(URL_PATTERN)]],
    resumeUrl: ['', [Validators.maxLength(255), Validators.pattern(URL_PATTERN)]]
  });

  protected readonly isInvalid = isInvalid;

  ngOnInit(): void {
    this.portfolio.getProfile().subscribe({
      next: profile => {
        this.fill(profile);
        this.loading.set(false);
      },
      error: err => {
        this.error.set(apiErrorMessage(err, 'Unable to load the profile.'));
        this.loading.set(false);
      }
    });
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.getRawValue();
    const payload: Profile = {
      name: v.name.trim(),
      title: v.title.trim(),
      tagline: v.tagline.trim(),
      shortIntroduction: v.shortIntroduction.trim(),
      about: {
        currentRole: v.currentRole.trim(),
        experienceYears: v.experienceYears.trim(),
        bio: v.bio.trim(),
        careerDirection: v.careerDirection.trim(),
        currentlyLearning: fromLines(v.currentlyLearning),
        goals: fromLines(v.goals)
      },
      contact: {
        email: v.email.trim(),
        location: v.location.trim(),
        github: v.github.trim(),
        linkedin: v.linkedin.trim()
      },
      resumeUrl: v.resumeUrl.trim()
    };

    this.saving.set(true);
    this.error.set(null);
    this.notice.set(null);
    this.api.updateProfile(payload).subscribe({
      next: profile => {
        this.fill(profile);
        this.saving.set(false);
        this.notice.set('Profile saved.');
      },
      error: err => {
        this.saving.set(false);
        this.error.set(apiErrorMessage(err));
      }
    });
  }

  private fill(profile: Profile): void {
    this.form.reset({
      name: profile.name,
      title: profile.title,
      tagline: profile.tagline,
      shortIntroduction: profile.shortIntroduction,
      currentRole: profile.about.currentRole,
      experienceYears: profile.about.experienceYears,
      bio: profile.about.bio,
      careerDirection: profile.about.careerDirection,
      currentlyLearning: toLines(profile.about.currentlyLearning),
      goals: toLines(profile.about.goals),
      email: profile.contact.email,
      location: profile.contact.location,
      github: profile.contact.github ?? '',
      linkedin: profile.contact.linkedin ?? '',
      resumeUrl: profile.resumeUrl ?? ''
    });
  }
}
