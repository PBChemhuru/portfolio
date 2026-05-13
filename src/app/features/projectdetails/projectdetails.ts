import { Component, HostListener, OnInit } from '@angular/core';
import { Project, PROJECTS } from '../../project.data';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Footer } from '../../core/footer/footer';
import { Navbar } from '../../core/navbar/navbar';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projectdetails',
  standalone: true,
  imports: [Navbar, Footer, CommonModule, RouterModule],
  templateUrl: './projectdetails.html',
  styleUrl: './projectdetails.css',
})
export class Projectdetails implements OnInit {
  project?: Project;
  constructor(private route: ActivatedRoute) {}
  ngOnInit() {
    this.route.params.subscribe((params) => {
      const projectId = +params['id'];
      this.project = PROJECTS.find((p) => p.id === projectId);
      console.log('Projectdetails component initialized with project:', this.project);
    });
  }
  showScrollTop = false;

  @HostListener('window:scroll')
  onWindowScroll() {
    this.showScrollTop = window.scrollY > 300;
  }

  scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }
}
