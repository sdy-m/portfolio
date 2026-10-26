import { provideRouter } from '@angular/router';
import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { Experience } from '../../core/models/experience.model';
import { Profile } from '../../core/models/profile.model';
import { Project } from '../../core/models/project.model';
import { PortfolioService } from '../../core/services/portfolio.service';
import { HomeComponent } from './home.component';
import { of } from 'rxjs';

describe('HomeComponent', () => {
  const profile: Profile = {
    name: 'Test Developer',
    title: 'Full-stack engineer',
    tagline: 'Building useful software',
    shortIntroduction: 'A short introduction.',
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

  const project: Project = {
    id: 'project-1',
    slug: 'portfolio',
    title: 'Portfolio case study',
    subtitle: '',
    shortDescription: 'A full-stack portfolio.',
    featured: true,
    overview: 'A case study.',
    technologyStack: ['Angular'],
    architecture: { summary: '', layers: [] },
    mainFeatures: [],
    technicalChallenges: [],
    technicalDecisions: [],
    lessonsLearned: [],
    githubUrl: '',
    liveDemoUrl: ''
  };

  const experiences: Experience[] = [];

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [
        provideRouter([]),
        {
          provide: PortfolioService,
          useValue: {
            getProfile: () => of(profile),
            getProjects: () => of([project]),
            getExperiences: () => of(experiences)
          }
        }
      ]
    });
  });

  it('renders profile details and the featured project', () => {
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('h1').textContent).toContain('Test Developer');
    expect(fixture.nativeElement.querySelector('h2').textContent).toContain('Full-stack engineer');
    expect(fixture.nativeElement.textContent).toContain('A short introduction.');
    expect(fixture.nativeElement.textContent).toContain('Portfolio case study');
  });
});
