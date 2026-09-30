import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Profile } from '../models/profile.model';
import { Experience } from '../models/experience.model';
import { SkillCategory } from '../models/skill.model';
import { Project } from '../models/project.model';

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  private readonly http = inject(HttpClient);

  // In Phase 1: Reads static JSON from public/data/
  // In Phase 2: Switch to Spring Boot REST endpoints (e.g., /api/profile, /api/experiences, /api/skills, /api/projects)
  private readonly dataUrl = 'data';

  getProfile(): Observable<Profile> {
    return this.http.get<Profile>(`${this.dataUrl}/profile.json`);
  }

  getExperiences(): Observable<Experience[]> {
    return this.http.get<Experience[]>(`${this.dataUrl}/experiences.json`);
  }

  getSkills(): Observable<SkillCategory[]> {
    return this.http.get<SkillCategory[]>(`${this.dataUrl}/skills.json`);
  }

  getProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(`${this.dataUrl}/projects.json`);
  }

  getProjectBySlug(slug: string): Observable<Project | undefined> {
    return this.getProjects().pipe(
      map(projects => projects.find(p => p.slug === slug))
    );
  }
}

