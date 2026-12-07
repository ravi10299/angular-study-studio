import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, withHashLocation, withInMemoryScrolling } from '@angular/router';
import { App } from './app';

bootstrapApplication(App, {
  providers: [provideRouter([
    { path: '', title: 'Study plan | Angular Study Studio', loadComponent: () => import('./dashboard').then(module => module.Dashboard) },
    { path: 'lesson/:id', loadComponent: () => import('./lesson-page').then(module => module.LessonPage) },
    { path: 'my-questions', title: 'My questions | Angular Study Studio', loadComponent: () => import('./my-questions-page').then(module => module.MyQuestionsPage) },
    { path: 'daily-question', title: 'Daily question | Angular Study Studio', loadComponent: () => import('./daily-question-page').then(module => module.DailyQuestionPage) },
    { path: 'revision', title: 'Revision | Angular Study Studio', loadComponent: () => import('./revision-page').then(module => module.RevisionPage) },
    { path: '**', redirectTo: '' },
  ], withHashLocation(), withInMemoryScrolling({ scrollPositionRestoration: 'enabled' }))],
}).catch(console.error);
