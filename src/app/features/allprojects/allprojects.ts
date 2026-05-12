import { Component } from '@angular/core';
import { FEATURED_PROJECTS } from '../../project.data';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from "@angular/router";

@Component({
  selector: 'app-allprojects',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './allprojects.html',
  styleUrl: './allprojects.css',
})
export class Allprojects {
   projects = FEATURED_PROJECTS;
}
