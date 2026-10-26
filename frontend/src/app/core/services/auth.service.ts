import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LoginRequest, LoginResponse } from '../models/admin.model';

const STORAGE_KEY = 'portfolio.admin.session';

interface StoredSession {
  token: string;
  expiresAt: string;
  username: string;
}

/** Holds the admin session. The token lives in sessionStorage so it is dropped when the tab closes. */
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly session = signal<StoredSession | null>(this.restore());

  readonly username = computed(() => this.session()?.username ?? null);

  get token(): string | null {
    return this.isAuthenticated() ? this.session()!.token : null;
  }

  isAuthenticated(): boolean {
    const session = this.session();
    if (!session) {
      return false;
    }
    if (Date.parse(session.expiresAt) <= Date.now()) {
      this.clear();
      return false;
    }
    return true;
  }

  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${environment.apiUrl}/auth/login`, credentials).pipe(
      tap(res => this.store({ token: res.token, expiresAt: res.expiresAt, username: res.username }))
    );
  }

  logout(redirect = true): void {
    this.clear();
    if (redirect) {
      void this.router.navigate(['/admin/login']);
    }
  }

  private store(session: StoredSession): void {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    this.session.set(session);
  }

  private clear(): void {
    sessionStorage.removeItem(STORAGE_KEY);
    this.session.set(null);
  }

  private restore(): StoredSession | null {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as StoredSession) : null;
    } catch {
      return null;
    }
  }
}
