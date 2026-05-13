import { Component,OnInit } from '@angular/core';
import { PROJECTS, Project } from '../../project.data';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, RouterModule } from '@angular/router';

@Component({
  selector: 'app-projects',
  imports: [CommonModule,RouterModule,RouterLink,RouterLinkActive],
  standalone:true,
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects implements OnInit {
  projects: Project[] = [];
  constructor(private router: Router) {}

  ngOnInit() {
    this.projects = PROJECTS.filter(project => project.featured);
  }

  goToAllProjects() {
    this.router.navigate(['/allprojects']);
  }
}
