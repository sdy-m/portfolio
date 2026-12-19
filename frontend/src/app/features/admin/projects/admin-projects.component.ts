import { Component, OnInit, inject, signal } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AdminApiService } from '../../../core/services/admin-api.service';
import { PortfolioService } from '../../../core/services/portfolio.service';
import { Project } from '../../../core/models/project.model';
import { ProjectPayload } from '../../../core/models/admin.model';
import { apiErrorMessage, fromCsv, fromLines, isInvalid, toLines } from '../../../core/utils/form-utils';

// Accepts empty, http(s) URLs or relative paths; mirrors the server-side rule.
const URL_PATTERN = /^(https?:\/\/\S+|[^:\s]+)?$/;
const SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

@Component({
  selector: 'app-admin-projects',
  imports: [ReactiveFormsModule],
  templateUrl: './admin-projects.component.html'
})
export class AdminProjectsComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly api = inject(AdminApiService);
  private readonly portfolio = inject(PortfolioService);

  readonly projects = signal<Project[]>([]);
  readonly loading = signal(true);
  readonly saving = signal(false);
  readonly error = signal<string | null>(null);
  readonly notice = signal<string | null>(null);
  /** `null` = form closed, `'new'` = creating, otherwise the id being edited. */
  readonly editing = signal<string | 'new' | null>(null);

  readonly form = this.fb.nonNullable.group({
    slug: ['', [Validators.required, Validators.maxLength(150), Validators.pattern(SLUG_PATTERN)]],
    title: ['', [Validators.required, Validators.maxLength(255)]],
    subtitle: ['', [Validators.maxLength(255)]],
    shortDescription: ['', [Validators.required, Validators.maxLength(5000)]],
    featured: [false],
    overview: ['', [Validators.required, Validators.maxLength(10000)]],
    technologyStack: [''],
    architectureSummary: ['', [Validators.maxLength(5000)]],
    layers: this.fb.array<FormGroup>([]),
    mainFeatures: [''],
    challenges: this.fb.array<FormGroup>([]),
    technicalDecisions: [''],
    lessonsLearned: [''],
    githubUrl: ['', [Validators.maxLength(255), Validators.pattern(URL_PATTERN)]],
    liveDemoUrl: ['', [Validators.maxLength(255), Validators.pattern(URL_PATTERN)]],
    docsUrl: ['', [Validators.maxLength(255), Validators.pattern(URL_PATTERN)]],
    displayOrder: this.fb.control<number | null>(null, [Validators.min(0)])
  });

  protected readonly isInvalid = isInvalid;

  get layers(): FormArray<FormGroup> {
    return this.form.controls.layers;
  }

  get challenges(): FormArray<FormGroup> {
    return this.form.controls.challenges;
  }

  ngOnInit(): void {
    this.load();
  }

  startCreate(): void {
    this.fill(null);
    this.editing.set('new');
    this.clearMessages();
  }

  startEdit(project: Project): void {
    this.fill(project);
    this.editing.set(project.id);
    this.clearMessages();
  }

  cancel(): void {
    this.editing.set(null);
  }

  addLayer(): void {
    this.layers.push(this.layerGroup());
  }

  removeLayer(index: number): void {
    this.layers.removeAt(index);
  }

  addChallenge(): void {
    this.challenges.push(this.challengeGroup());
  }

  removeChallenge(index: number): void {
    this.challenges.removeAt(index);
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.getRawValue();
    const payload: ProjectPayload = {
      slug: v.slug.trim(),
      title: v.title.trim(),
      subtitle: v.subtitle.trim(),
      shortDescription: v.shortDescription.trim(),
      featured: v.featured,
      overview: v.overview.trim(),
      technologyStack: fromCsv(v.technologyStack),
      architecture: {
        summary: v.architectureSummary.trim(),
        layers: v.layers.map(l => ({ layer: l['layer'].trim(), tech: l['tech'].trim(), details: l['details'].trim() }))
      },
      mainFeatures: fromLines(v.mainFeatures),
      technicalChallenges: v.challenges.map(c => ({ challenge: c['challenge'].trim(), solution: c['solution'].trim() })),
      technicalDecisions: fromLines(v.technicalDecisions),
      lessonsLearned: fromLines(v.lessonsLearned),
      githubUrl: v.githubUrl.trim(),
      liveDemoUrl: v.liveDemoUrl.trim(),
      docsUrl: v.docsUrl.trim(),
      displayOrder: v.displayOrder
    };
    const id = this.editing();
    const request = id && id !== 'new' ? this.api.updateProject(id, payload) : this.api.createProject(payload);

    this.saving.set(true);
    this.clearMessages();
    request.subscribe({
      next: () => {
        this.saving.set(false);
        this.editing.set(null);
        this.notice.set('Project saved.');
        this.load();
      },
      error: err => {
        this.saving.set(false);
        this.error.set(apiErrorMessage(err));
      }
    });
  }

  remove(project: Project): void {
    if (!confirm(`Delete the project "${project.title}"? This cannot be undone.`)) {
      return;
    }
    this.clearMessages();
    this.api.deleteProject(project.id).subscribe({
      next: () => {
        this.notice.set('Project deleted.');
        this.load();
      },
      error: err => this.error.set(apiErrorMessage(err))
    });
  }

  private layerGroup(layer = '', tech = '', details = ''): FormGroup {
    return this.fb.nonNullable.group({
      layer: [layer, [Validators.required, Validators.maxLength(255)]],
      tech: [tech, [Validators.required, Validators.maxLength(255)]],
      details: [details, [Validators.required, Validators.maxLength(2000)]]
    });
  }

  private challengeGroup(challenge = '', solution = ''): FormGroup {
    return this.fb.nonNullable.group({
      challenge: [challenge, [Validators.required, Validators.maxLength(2000)]],
      solution: [solution, [Validators.required, Validators.maxLength(2000)]]
    });
  }

  private fill(project: Project | null): void {
    this.layers.clear();
    this.challenges.clear();
    this.form.reset({
      slug: project?.slug ?? '',
      title: project?.title ?? '',
      subtitle: project?.subtitle ?? '',
      shortDescription: project?.shortDescription ?? '',
      featured: project?.featured ?? false,
      overview: project?.overview ?? '',
      technologyStack: (project?.technologyStack ?? []).join(', '),
      architectureSummary: project?.architecture?.summary ?? '',
      mainFeatures: toLines(project?.mainFeatures),
      technicalDecisions: toLines(project?.technicalDecisions),
      lessonsLearned: toLines(project?.lessonsLearned),
      githubUrl: project?.githubUrl ?? '',
      liveDemoUrl: project?.liveDemoUrl ?? '',
      docsUrl: project?.docsUrl ?? '',
      displayOrder: project?.displayOrder ?? null
    });
    (project?.architecture?.layers ?? []).forEach(l => this.layers.push(this.layerGroup(l.layer, l.tech, l.details)));
    (project?.technicalChallenges ?? []).forEach(c => this.challenges.push(this.challengeGroup(c.challenge, c.solution)));
  }

  private load(): void {
    this.portfolio.getProjects().subscribe({
      next: projects => {
        this.projects.set(projects);
        this.loading.set(false);
      },
      error: err => {
        this.error.set(apiErrorMessage(err, 'Unable to load projects.'));
        this.loading.set(false);
      }
    });
  }

  private clearMessages(): void {
    this.error.set(null);
    this.notice.set(null);
  }
}
