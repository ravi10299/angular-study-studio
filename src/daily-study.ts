import { DestroyRef, Injectable, computed, inject, signal } from '@angular/core';
import { dailyQuestionFor } from './daily-questions';
import { Progress } from './progress';
import { millisecondsUntilNextStudyDay } from './study-calendar';

@Injectable({ providedIn: 'root' })
export class DailyStudy {
  private readonly progress = inject(Progress);
  private readonly clock = signal(new Date());
  readonly today = computed(() => dailyQuestionFor(this.clock(), this.progress.personalQuestions()));
  private timer: number | undefined;

  constructor() {
    const refresh = () => this.refresh();
    this.refresh();
    window.addEventListener('focus', refresh);
    document.addEventListener('visibilitychange', refresh);
    inject(DestroyRef).onDestroy(() => {
      window.clearTimeout(this.timer);
      window.removeEventListener('focus', refresh);
      document.removeEventListener('visibilitychange', refresh);
    });
  }

  private refresh(): void {
    const now = new Date();
    this.clock.set(now);
    window.clearTimeout(this.timer);
    this.timer = window.setTimeout(() => this.refresh(), millisecondsUntilNextStudyDay(now));
  }
}
