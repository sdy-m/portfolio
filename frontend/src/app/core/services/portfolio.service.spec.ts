import { HttpErrorResponse, provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { environment } from '../../../environments/environment';
import { Profile } from '../models/profile.model';
import { PortfolioService } from './portfolio.service';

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
