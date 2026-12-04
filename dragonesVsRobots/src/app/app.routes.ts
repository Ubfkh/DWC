import { Routes } from '@angular/router';
import { EnfrentamientoEpico } from './EnfrentamientoEpico/EnfrentamientoEpico';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'EnfrentamientoEpico',
    pathMatch: 'full',
  },
  {
    path: 'EnfrentamientoEpico',
    component: EnfrentamientoEpico,
  },
];
