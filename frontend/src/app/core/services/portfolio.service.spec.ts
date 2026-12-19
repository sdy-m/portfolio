import { HttpErrorResponse, provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { environment } from '../../../environments/environment';
import { Experience } from '../models/experience.model';
import { Profile } from '../models/profile.model';
import { Project } from '../models/project.model';
import { SkillCategory } from '../models/skill.model';
import { PORTFOLIO_STATIC_CONTENT, PortfolioService } from './portfolio.service';

describe('PortfolioService', () => {
  let service: PortfolioService;
  let httpTestingController: HttpTestingController;

  const profile: Profile = {
    name: 'Test Developer',
    title: 'Full-stack developer',
    tagline: 'Building useful software',
    shortIntroduction: 'A test profile.',
    about: {
      currentRole: 'Developer',
      experienceYears: '5',
      bio: 'Test bio.',
      careerDirection: 'Engineering',
      currentlyLearning: [],
      goals: []
    },
    contact: {
      email: 'test@example.com',
      location: 'Remote',
      github: '',
      linkedin: ''
    },
    resumeUrl: ''
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(PortfolioService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTestingController.verify());

  it('retrieves the public profile from the configured API', () => {
    let result: Profile | undefined;
    service.getProfile().subscribe(value => (result = value));

    const request = httpTestingController.expectOne(`${environment.apiUrl}/profile`);
    expect(request.request.method).toBe('GET');
    request.flush(profile);

    expect(result).toEqual(profile);
  });

  it('returns undefined when a case study does not exist', () => {
    let result: unknown;
    service.getProjectBySlug('missing case study').subscribe(value => (result = value));

    const request = httpTestingController.expectOne(`${environment.apiUrl}/projects/missing%20case%20study`);
    expect(request.request.method).toBe('GET');
    request.flush({}, { status: 404, statusText: 'Not Found' });

    expect(result).toBeUndefined();
  });

  it('preserves non-not-found API failures', () => {
    let result: HttpErrorResponse | undefined;
    service.getProjectBySlug('portfolio').subscribe({
      error: error => {
        if (error instanceof HttpErrorResponse) {
          result = error;
        }
      }
    });

    const request = httpTestingController.expectOne(`${environment.apiUrl}/projects/portfolio`);
    request.flush({}, { status: 500, statusText: 'Server Error' });

    expect(result).toBeInstanceOf(HttpErrorResponse);
    expect(result?.status).toBe(500);
  });
});

describe('PortfolioService (static content mode)', () => {
  let service: PortfolioService;
  let httpTestingController: HttpTestingController;

  const project: Project = {
    id: '1',
    slug: 'developer-portfolio',
    title: 'Developer Portfolio',
    subtitle: 'Full-Stack Portfolio',
    shortDescription: 'Static portfolio project.',
    featured: true,
    overview: 'Overview',
    technologyStack: ['Angular 22'],
    architecture: { summary: '', layers: [] },
    mainFeatures: [],
    technicalChallenges: [],
    technicalDecisions: [],
    lessonsLearned: [],
    githubUrl: '',
    liveDemoUrl: '',
    displayOrder: 1
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: PORTFOLIO_STATIC_CONTENT, useValue: true }
      ]
    });
    service = TestBed.inject(PortfolioService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTestingController.verify());

  it('loads public profile, experiences, skills, and projects from static JSON assets', () => {
    let profileResult: Profile | undefined;
    let experiencesResult: Experience[] | undefined;
    let skillsResult: SkillCategory[] | undefined;
    let projectsResult: Project[] | undefined;

    service.getProfile().subscribe(value => (profileResult = value));
    service.getExperiences().subscribe(value => (experiencesResult = value));
    service.getSkills().subscribe(value => (skillsResult = value));
    service.getProjects().subscribe(value => (projectsResult = value));

    httpTestingController.expectOne('/data/profile.json').flush({
      name: 'Static Dev',
      title: 'Developer',
      tagline: '',
      shortIntroduction: '',
      about: {
        currentRole: '',
        experienceYears: '',
        bio: '',
        careerDirection: '',
        currentlyLearning: [],
        goals: []
      },
      contact: { email: '', location: '', github: '', linkedin: '' },
      resumeUrl: ''
    });
    httpTestingController.expectOne('/data/experiences.json').flush([]);
    httpTestingController.expectOne('/data/skills.json').flush([]);
    httpTestingController.expectOne('/data/projects.json').flush([project]);

    expect(profileResult?.name).toBe('Static Dev');
    expect(experiencesResult).toEqual([]);
    expect(skillsResult).toEqual([]);
    expect(projectsResult).toEqual([project]);
  });

  it('resolves getProjectBySlug from static projects.json and returns undefined when missing', () => {
    let found: Project | undefined;
    let missing: Project | undefined = project;

    service.getProjectBySlug('developer-portfolio').subscribe(value => (found = value));
    httpTestingController.expectOne('/data/projects.json').flush([project]);
    expect(found).toEqual(project);

    service.getProjectBySlug('unknown-slug').subscribe(value => (missing = value));
    httpTestingController.expectOne('/data/projects.json').flush([project]);
    expect(missing).toBeUndefined();
  });
});
