import { Routes } from '@angular/router';
import { adminEnabledGuard } from './core/guards/admin-enabled.guard';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent),
    title: 'Home | Developer Portfolio'
  },
  {
    path: 'about',
    loadComponent: () => import('./features/about/about.component').then(m => m.AboutComponent),
    title: 'About | Developer Portfolio'
  },
  {
    path: 'experience',
    loadComponent: () => import('./features/experience/experience.component').then(m => m.ExperienceComponent),
    title: 'Experience | Developer Portfolio'
  },
  {
    path: 'skills',
    loadComponent: () => import('./features/skills/skills.component').then(m => m.SkillsComponent),
    title: 'Skills | Developer Portfolio'
  },
  {
    path: 'projects',
    loadComponent: () => import('./features/projects/projects.component').then(m => m.ProjectsComponent),
    title: 'Projects | Developer Portfolio'
  },
  {
    path: 'projects/:slug',
    loadComponent: () => import('./features/projects/project-detail/project-detail.component').then(m => m.ProjectDetailComponent),
    title: 'Project Case Study | Developer Portfolio'
  },
  {
    path: 'resume',
    loadComponent: () => import('./features/resume/resume.component').then(m => m.ResumeComponent),
    title: 'Resume | Developer Portfolio'
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/contact/contact.component').then(m => m.ContactComponent),
    title: 'Contact | Developer Portfolio'
  },
  {
    path: 'admin/login',
    canActivate: [adminEnabledGuard],
    loadComponent: () => import('./features/admin/login/admin-login.component').then(m => m.AdminLoginComponent),
    title: 'Admin Login | Developer Portfolio'
  },
  {
    path: 'admin',
    canActivate: [adminEnabledGuard, authGuard],
    loadComponent: () => import('./features/admin/layout/admin-layout.component').then(m => m.AdminLayoutComponent),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'messages' },
      {
        path: 'messages',
        loadComponent: () => import('./features/admin/messages/admin-messages.component').then(m => m.AdminMessagesComponent),
        title: 'Messages | Admin'
      },
      {
        path: 'projects',
        loadComponent: () => import('./features/admin/projects/admin-projects.component').then(m => m.AdminProjectsComponent),
        title: 'Projects | Admin'
      },
      {
        path: 'experiences',
        loadComponent: () => import('./features/admin/experiences/admin-experiences.component').then(m => m.AdminExperiencesComponent),
        title: 'Experience | Admin'
      },
      {
        path: 'skills',
        loadComponent: () => import('./features/admin/skills/admin-skills.component').then(m => m.AdminSkillsComponent),
        title: 'Skills | Admin'
      },
      {
        path: 'profile',
        loadComponent: () => import('./features/admin/profile/admin-profile.component').then(m => m.AdminProfileComponent),
        title: 'Profile | Admin'
      }
    ]
  },
  {
    path: '**',
    redirectTo: ''
  }
];
