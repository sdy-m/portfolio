import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  template: `
    <footer class="mt-auto py-4 bg-white border-top">
      <div class="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
        <div class="text-muted small">
          &copy; {{ currentYear }} Developer Portfolio. Built with Angular 22 & Spring Boot architecture.
        </div>
        <div class="d-flex align-items-center gap-3">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" class="text-secondary fs-5" aria-label="GitHub">
            <i class="bi bi-github"></i>
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" class="text-secondary fs-5" aria-label="LinkedIn">
            <i class="bi bi-linkedin"></i>
          </a>
          <a routerLink="/contact" class="text-secondary fs-5" aria-label="Email / Contact">
            <i class="bi bi-envelope-fill"></i>
          </a>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {
  readonly currentYear = new Date().getFullYear();
}

