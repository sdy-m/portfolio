import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../core/services/portfolio.service';
import { SkillCategory } from '../../core/models/skill.model';

@Component({
  selector: 'app-skills',
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.css'
})
export class SkillsComponent implements OnInit {
  private readonly portfolioService = inject(PortfolioService);
  skillCategories = signal<SkillCategory[]>([]);

  ngOnInit(): void {
    this.portfolioService.getSkills().subscribe(data => this.skillCategories.set(data));
  }
}
