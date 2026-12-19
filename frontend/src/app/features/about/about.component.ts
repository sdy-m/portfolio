import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PortfolioService } from '../../core/services/portfolio.service';
import { Profile } from '../../core/models/profile.model';

@Component({
  selector: 'app-about',
  imports: [CommonModule, RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent implements OnInit {
  private readonly portfolioService = inject(PortfolioService);
  profile = signal<Profile | null>(null);
  bioParagraphs = computed(() =>
    (this.profile()?.about?.bio ?? '')
      .split(/\n\s*\n/)
      .map(paragraph => paragraph.trim())
      .filter(Boolean)
  );

  ngOnInit(): void {
    this.portfolioService.getProfile().subscribe(data => this.profile.set(data));
  }
}
