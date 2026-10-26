import { Component, OnInit, inject, signal } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AdminApiService } from '../../../core/services/admin-api.service';
import { AdminSkillCategory, SkillCategoryPayload } from '../../../core/models/admin.model';
import { apiErrorMessage, isInvalid } from '../../../core/utils/form-utils';

@Component({
  selector: 'app-admin-skills',
  imports: [ReactiveFormsModule],
  templateUrl: './admin-skills.component.html'
})
export class AdminSkillsComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly api = inject(AdminApiService);

  readonly categories = signal<AdminSkillCategory[]>([]);
  readonly loading = signal(true);
  readonly saving = signal(false);
  readonly error = signal<string | null>(null);
  readonly notice = signal<string | null>(null);
  /** `null` = form closed, `'new'` = creating, otherwise the id being edited. */
  readonly editing = signal<string | 'new' | null>(null);

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(100)]],
    description: ['', [Validators.maxLength(500)]],
    displayOrder: this.fb.control<number | null>(null, [Validators.min(0)]),
    skills: this.fb.array([this.newSkill()])
  });

  protected readonly isInvalid = isInvalid;

  get skills(): FormArray {
    return this.form.controls.skills;
  }

  ngOnInit(): void {
    this.load();
  }

  startCreate(): void {
    this.resetForm({ name: '', description: '', displayOrder: null }, []);
    this.editing.set('new');
    this.clearMessages();
  }

  startEdit(category: AdminSkillCategory): void {
    this.resetForm(
      { name: category.name, description: category.description ?? '', displayOrder: category.displayOrder },
      category.skills.map(s => ({ name: s.name, highlight: s.highlight }))
    );
    this.editing.set(category.id);
    this.clearMessages();
  }

  cancel(): void {
    this.editing.set(null);
  }

  addSkill(): void {
    this.skills.push(this.newSkill());
  }

  removeSkill(index: number): void {
    this.skills.removeAt(index);
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const payload: SkillCategoryPayload = {
      name: raw.name.trim(),
      description: raw.description.trim(),
      displayOrder: raw.displayOrder,
      skills: (raw.skills as { name: string; highlight: boolean }[])
        .map(s => ({ name: s.name.trim(), highlight: s.highlight }))
        .filter(s => s.name.length > 0)
    };
    const id = this.editing();
    const request = id && id !== 'new' ? this.api.updateSkillCategory(id, payload) : this.api.createSkillCategory(payload);

    this.saving.set(true);
    this.clearMessages();
    request.subscribe({
      next: () => {
        this.saving.set(false);
        this.editing.set(null);
        this.notice.set('Skill category saved.');
        this.load();
      },
      error: err => {
        this.saving.set(false);
        this.error.set(apiErrorMessage(err));
      }
    });
  }

  remove(category: AdminSkillCategory): void {
    if (!confirm(`Delete the category "${category.name}" and all of its skills?`)) {
      return;
    }
    this.clearMessages();
    this.api.deleteSkillCategory(category.id).subscribe({
      next: () => {
        this.notice.set('Skill category deleted.');
        this.load();
      },
      error: err => this.error.set(apiErrorMessage(err))
    });
  }

  private newSkill(name = '', highlight = false) {
    return this.fb.nonNullable.group({
      name: [name, [Validators.maxLength(150)]],
      highlight: [highlight]
    });
  }

  private resetForm(
    values: { name: string; description: string; displayOrder: number | null },
    skills: { name: string; highlight: boolean }[]
  ): void {
    this.form.reset(values);
    this.skills.clear();
    (skills.length > 0 ? skills : [{ name: '', highlight: false }]).forEach(s =>
      this.skills.push(this.newSkill(s.name, s.highlight))
    );
  }

  private load(): void {
    this.api.getSkillCategories().subscribe({
      next: categories => {
        this.categories.set(categories);
        this.loading.set(false);
      },
      error: err => {
        this.error.set(apiErrorMessage(err, 'Unable to load skills.'));
        this.loading.set(false);
      }
    });
  }

  private clearMessages(): void {
    this.error.set(null);
    this.notice.set(null);
  }
}
