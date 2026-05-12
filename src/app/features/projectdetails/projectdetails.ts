import { Component, OnInit } from '@angular/core';
import { FEATURED_PROJECTS, Project } from '../../project.data';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-projectdetails',
  imports: [],
  templateUrl: './projectdetails.html',
  styleUrl: './projectdetails.css',
})
export class Projectdetails implements OnInit {
    project?: Project;
    constructor(private route: ActivatedRoute) {}
  ngOnInit() {
    this.route.params.subscribe(params => {
      const projectId = +params['id'];
      this.project = FEATURED_PROJECTS.find(p => p.id === projectId);
    }) ;
  }
}
