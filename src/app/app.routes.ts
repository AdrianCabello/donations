import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/screen/screen.component').then(m => m.ScreenComponent)
  },
  {
    path: 'screen',
    loadComponent: () => import('./components/screen/screen.component').then(m => m.ScreenComponent)
  },
  {
    path: 'admin',
    loadComponent: () => import('./components/admin/admin.component').then(m => m.AdminComponent)
  }
];
