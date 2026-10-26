import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PortfolioService } from '../../core/services/portfolio.service';
import { Project } from '../../core/models/project.model';

@Component({
  selector: 'app-projects',
  imports: [CommonModule, RouterLink],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent implements OnInit {
  private readonly portfolioService = inject(PortfolioService);
  projects = signal<Project[]>([]);

  ngOnInit(): void {
    this.portfolioService.getProjects().subscribe(data => this.projects.set(data));
  }
}
