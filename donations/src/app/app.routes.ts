import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'screen',
    loadComponent: () => import('./components/screen/screen.component').then(m => m.ScreenComponent)
  },
  {
    path: 'admin',
    loadComponent: () => import('./components/admin/admin.component').then(m => m.AdminComponent)
  },
  {
    path: '',
    redirectTo: '/screen',
    pathMatch: 'full'
  }
];
