import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, withHashLocation, withInMemoryScrolling } from '@angular/router';
import { App } from './app';

bootstrapApplication(App, {
  providers: [provideRouter([
    { path: '', title: 'Study plan | Angular Study Studio', loadComponent: () => import('./dashboard').then(module => module.Dashboard) },
    { path: 'lesson/:id', loadComponent: () => import('./lesson-page').then(module => module.LessonPage) },
    { path: 'revision', title: 'Revision | Angular Study Studio', loadComponent: () => import('./revision-page').then(module => module.RevisionPage) },
    { path: '**', redirectTo: '' },
  ], withHashLocation(), withInMemoryScrolling({ scrollPositionRestoration: 'enabled' }))],
}).catch(console.error);
