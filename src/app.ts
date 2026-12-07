import { Component, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Progress } from './progress';
import { lessons } from './curriculum';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
})
export class App {
  readonly progress = inject(Progress);
  private readonly router = inject(Router);
  readonly lessons = lessons;
  readonly menuOpen = signal(false);
  readonly route = signal(this.router.url);
  readonly storageMessage = computed(() => this.progress.canSave()
    ? 'Saved in this browser'
    : 'Progress could not be saved');
  readonly navLabel = computed(() => {
    if (this.route() === '/my-questions') return 'My questions';
    if (this.route() === '/daily-question') return 'Daily question';
    if (this.route().startsWith('/lesson/')) return 'Lesson';
    return this.route().startsWith('/revision') ? 'Revision' : 'Study plan';
  });

  constructor() {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.route.set(event.urlAfterRedirects);
        this.menuOpen.set(false);
      }
    });
  }
}
