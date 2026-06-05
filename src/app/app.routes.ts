import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/inbox/inbox').then((m) => m.InboxComponent),
  },
  {
    path: 'settings/groups',
    loadComponent: () => import('./pages/groups/groups').then((m) => m.GroupsComponent),
  },
  { path: '**', redirectTo: '' },
];
