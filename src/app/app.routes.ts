import { Routes } from '@angular/router';
import { Allprojects } from './features/allprojects/allprojects';
import { Mainlayout } from './core/mainlayout/mainlayout';
import { Projectdetails } from './features/projectdetails/projectdetails';

export const routes: Routes = [
  { path: '', component: Mainlayout },
  { path: 'allprojects', component: Allprojects },
  { path: 'allprojects/:id', component: Projectdetails },
];
