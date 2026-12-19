import { Injectable, InjectionToken, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, map, of, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Profile } from '../models/profile.model';
import { Experience } from '../models/experience.model';
import { SkillCategory } from '../models/skill.model';
import { Project } from '../models/project.model';

export const PORTFOLIO_STATIC_CONTENT = new InjectionToken<boolean>('PORTFOLIO_STATIC_CONTENT', {
  providedIn: 'root',
  factory: () => environment.staticContent
});

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;
  private readonly staticContent = inject(PORTFOLIO_STATIC_CONTENT);

  getProfile(): Observable<Profile> {
    if (this.staticContent) {
      return this.http.get<Profile>('/data/profile.json');
    }
    return this.http.get<Profile>(`${this.apiUrl}/profile`);
  }

  getExperiences(): Observable<Experience[]> {
    if (this.staticContent) {
      return this.http.get<Experience[]>('/data/experiences.json');
    }
    return this.http.get<Experience[]>(`${this.apiUrl}/experiences`);
  }

  getSkills(): Observable<SkillCategory[]> {
    if (this.staticContent) {
      return this.http.get<SkillCategory[]>('/data/skills.json');
    }
    return this.http.get<SkillCategory[]>(`${this.apiUrl}/skills`);
  }

  getProjects(): Observable<Project[]> {
    if (this.staticContent) {
      return this.http.get<Project[]>('/data/projects.json');
    }
    return this.http.get<Project[]>(`${this.apiUrl}/projects`);
  }

  getProjectBySlug(slug: string): Observable<Project | undefined> {
    if (this.staticContent) {
      return this.getProjects().pipe(map(projects => projects.find(project => project.slug === slug)));
    }
    return this.http.get<Project>(`${this.apiUrl}/projects/${encodeURIComponent(slug)}`).pipe(
      catchError((error: unknown) =>
        error instanceof HttpErrorResponse && error.status === 404 ? of(undefined) : throwError(() => error)
      )
    );
  }
}

