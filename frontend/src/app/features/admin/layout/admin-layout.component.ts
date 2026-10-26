import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-admin-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './admin-layout.component.html'
})
export class AdminLayoutComponent {
  protected readonly auth = inject(AuthService);

  protected readonly sections = [
    { path: 'messages', label: 'Messages', icon: 'bi-inbox' },
    { path: 'projects', label: 'Projects', icon: 'bi-kanban' },
    { path: 'experiences', label: 'Experience', icon: 'bi-briefcase' },
    { path: 'skills', label: 'Skills', icon: 'bi-stars' },
    { path: 'profile', label: 'Profile', icon: 'bi-person-vcard' }
  ];

  logout(): void {
    this.auth.logout();
  }
}
