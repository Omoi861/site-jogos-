import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/dashboard/dashboard').then(m => m.Dashboard)
  },
  {
    path: 'map',
    loadComponent: () => import('./features/map/map-view').then(m => m.MapView)
  },
  {
    path: 'missions',
    loadComponent: () => import('./features/missions/missions').then(m => m.Missions)
  },
  {
    path: 'items',
    loadComponent: () => import('./features/items/items').then(m => m.Items)
  },
  {
    path: 'profile',
    loadComponent: () => import('./features/profile/profile').then(m => m.Profile)
  }
];
