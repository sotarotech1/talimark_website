import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '',
    pathMatch: 'full',
  },
  {
    path: '',
    loadComponent: () => import("./Pages/login/login").then(c => c.Login),
    title: 'Iniciar Sesión - Talimark'
  },
  {
    path: 'dashboard',
    loadComponent: () => import("./Core/layout/layout").then(c => c.Layout),
    children: [
      {
        path: 'home',
        loadComponent:() => import("./Pages/Dashboard/home/home").then(c => c.Home),
        title: 'Dashboard - Talimark'
      }
    ]
  }
];
