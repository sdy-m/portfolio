import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  AdminMessage,
  AdminSkillCategory,
  ExperiencePayload,
  ProfilePayload,
  ProjectPayload,
  SkillCategoryPayload
} from '../models/admin.model';
import { Experience } from '../models/experience.model';
import { Profile } from '../models/profile.model';
import { Project } from '../models/project.model';

/** Authenticated content-management calls; the auth interceptor adds the bearer token. */
@Injectable({
  providedIn: 'root'
})
export class AdminApiService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/admin`;

  updateProfile(payload: ProfilePayload): Observable<Profile> {
    return this.http.put<Profile>(`${this.base}/profile`, payload);
  }

  createProject(payload: ProjectPayload): Observable<Project> {
    return this.http.post<Project>(`${this.base}/projects`, payload);
  }

  updateProject(id: string, payload: ProjectPayload): Observable<Project> {
    return this.http.put<Project>(`${this.base}/projects/${id}`, payload);
  }

  deleteProject(id: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/projects/${id}`);
  }

  createExperience(payload: ExperiencePayload): Observable<Experience> {
    return this.http.post<Experience>(`${this.base}/experiences`, payload);
  }

  updateExperience(id: string, payload: ExperiencePayload): Observable<Experience> {
    return this.http.put<Experience>(`${this.base}/experiences/${id}`, payload);
  }

  deleteExperience(id: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/experiences/${id}`);
  }

  getSkillCategories(): Observable<AdminSkillCategory[]> {
    return this.http.get<AdminSkillCategory[]>(`${this.base}/skill-categories`);
  }

  createSkillCategory(payload: SkillCategoryPayload): Observable<AdminSkillCategory> {
    return this.http.post<AdminSkillCategory>(`${this.base}/skill-categories`, payload);
  }

  updateSkillCategory(id: string, payload: SkillCategoryPayload): Observable<AdminSkillCategory> {
    return this.http.put<AdminSkillCategory>(`${this.base}/skill-categories/${id}`, payload);
  }

  deleteSkillCategory(id: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/skill-categories/${id}`);
  }

  getMessages(): Observable<AdminMessage[]> {
    return this.http.get<AdminMessage[]>(`${this.base}/messages`);
  }

  setMessageRead(id: string, read: boolean): Observable<AdminMessage> {
    return this.http.patch<AdminMessage>(`${this.base}/messages/${id}/read`, { read });
  }

  deleteMessage(id: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/messages/${id}`);
  }
}
