import { Routes } from '@angular/router';
import { BirdTracker } from './bird-tracker/bird-tracker';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'bird-tracker',
    pathMatch: 'full',
  },
  {
    path: 'bird-tracker',
    component: BirdTracker,
  },
];
