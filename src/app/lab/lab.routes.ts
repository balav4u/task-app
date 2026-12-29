import { Routes } from '@angular/router';

// loadChildren points here: a whole GROUP of routes that is downloaded only when /lab is opened.
export const LAB_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./lab').then((m) => m.Lab),
  },
];
