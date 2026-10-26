import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-admin-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './admin-login.component.html'
})
export class AdminLoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly isSubmitting = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required]]
  });

  constructor() {
    if (this.auth.isAuthenticated()) {
      void this.router.navigateByUrl('/admin');
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    this.errorMessage.set(null);
    this.auth.login(this.form.getRawValue()).subscribe({
      next: () => {
        this.isSubmitting.set(false);
        void this.router.navigateByUrl(this.safeReturnUrl());
      },
      error: (err: HttpErrorResponse) => {
        this.isSubmitting.set(false);
        this.form.controls.password.reset('');
        this.errorMessage.set(this.toErrorMessage(err));
      }
    });
  }

  // Only in-app admin paths are honoured so the redirect cannot be used to leave the site.
  private safeReturnUrl(): string {
    const target = this.route.snapshot.queryParamMap.get('returnUrl');
    return target && /^\/admin(\/|$)/.test(target) && !target.startsWith('/admin/login') ? target : '/admin';
  }

  private toErrorMessage(err: HttpErrorResponse): string {
    if (err.status === 401) {
      return 'Invalid username or password.';
    }
    if (err.status === 429) {
      return 'Too many failed attempts. Please wait a few minutes and try again.';
    }
    if (err.status === 0) {
      return 'Unable to reach the server.';
    }
    return 'Sign-in failed. Please try again.';
  }
}
