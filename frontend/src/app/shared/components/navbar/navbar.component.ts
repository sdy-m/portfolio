import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="border-bottom bg-white sticky-top shadow-sm">
      <nav class="navbar navbar-expand-lg navbar-light container py-2">
        <a class="navbar-brand d-flex align-items-center gap-2 text-dark" routerLink="/">
          <span class="badge bg-primary text-white p-2 rounded-3">
            <i class="bi bi-code-slash fs-6"></i>
          </span>
          <span class="fw-bold tracking-tight">Portfolio</span>
        </a>

        <button
          class="navbar-toggler border-0"
          type="button"
          (click)="toggleMenu()"
          aria-controls="navbarNav"
          [attr.aria-expanded]="isMenuOpen()"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" [class.show]="isMenuOpen()" id="navbarNav">
          <ul class="navbar-nav ms-auto align-items-lg-center gap-1 gap-lg-2 my-2 my-lg-0">
            <li class="nav-item">
              <a class="nav-link px-2" routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}" (click)="closeMenu()">Home</a>
            </li>
            <li class="nav-item">
              <a class="nav-link px-2" routerLink="/about" routerLinkActive="active" (click)="closeMenu()">About</a>
            </li>
            <li class="nav-item">
              <a class="nav-link px-2" routerLink="/experience" routerLinkActive="active" (click)="closeMenu()">Experience</a>
            </li>
            <li class="nav-item">
              <a class="nav-link px-2" routerLink="/skills" routerLinkActive="active" (click)="closeMenu()">Skills</a>
            </li>
            <li class="nav-item">
              <a class="nav-link px-2" routerLink="/projects" routerLinkActive="active" (click)="closeMenu()">Projects</a>
            </li>
            <li class="nav-item">
              <a class="nav-link px-2" routerLink="/resume" routerLinkActive="active" (click)="closeMenu()">Resume</a>
            </li>
            <li class="nav-item ms-lg-2">
              <a class="btn btn-outline-primary btn-sm px-3 rounded-pill" routerLink="/contact" (click)="closeMenu()">
                <i class="bi bi-envelope me-1"></i> Contact
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  `,
  styles: [`
    .nav-link.active {
      font-weight: 600;
      color: var(--primary-color) !important;
    }
  `]
})
export class NavbarComponent {
  isMenuOpen = signal(false);

  toggleMenu() {
    this.isMenuOpen.update(v => !v);
  }

  closeMenu() {
    this.isMenuOpen.set(false);
  }
}

