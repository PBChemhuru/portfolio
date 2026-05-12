import { Component } from '@angular/core';
import { FEATURED_PROJECTS } from '../../project.data';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  standalone:true,
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  projects = FEATURED_PROJECTS;
  constructor(private router: Router) {}

  goToAllProjects() {
    this.router.navigate(['/allprojects']);
  }
}
