import { Routes } from '@angular/router';
import { unsavedGuard } from './core/unsaved.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'tasks', pathMatch: 'full' },

  // loadComponent = "download this page's code only when someone visits it" (lazy loading)
  {
    path: 'tasks',
    title: 'My Tasks',
    loadComponent: () => import('./tasks/task-list').then((m) => m.TaskList),
  },
  {
    path: 'tasks/:id', // :id is a route parameter
    title: 'Task details',
    loadComponent: () => import('./tasks/task-detail').then((m) => m.TaskDetail),
  },
  {
    path: 'add',
    title: 'Add task',
    loadComponent: () => import('./tasks/task-form').then((m) => m.TaskForm),
    canDeactivate: [unsavedGuard], // guard: warns before leaving with unsaved text
  },

  {
    path: 'people',
    title: 'Signal Forms demo',
    loadComponent: () => import('./people/people-table').then((m) => m.PeopleTable),
  },

  // loadChildren = lazy-load a whole group of routes
  {
    path: 'lab',
    title: 'Level 2 lab',
    loadChildren: () => import('./lab/lab.routes').then((m) => m.LAB_ROUTES),
  },

  { path: '**', redirectTo: 'tasks' },
];
