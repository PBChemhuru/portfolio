import { Component, HostListener, OnInit } from '@angular/core';
import { PROJECTS } from '../../project.data';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterModule } from '@angular/router';
import { Navbar } from '../../core/navbar/navbar';
import { Footer } from '../../core/footer/footer';

@Component({
  selector: 'app-allprojects',
  imports: [CommonModule, RouterLink, RouterLinkActive, Navbar, Footer,RouterModule],
  templateUrl: './allprojects.html',
  styleUrl: './allprojects.css',
})
export class Allprojects implements OnInit{
  projects = PROJECTS;
  showScrollTop = false;

  ngOnInit(): void {
    console.log('Allprojects component initialized with projects:', this.projects);
  }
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
