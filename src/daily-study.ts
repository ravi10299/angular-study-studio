import { DestroyRef, Injectable, inject, signal } from '@angular/core';
import { dailyQuestionFor, millisecondsUntilNextStudyDay } from './daily-questions';

@Injectable({ providedIn: 'root' })
export class DailyStudy {
  private readonly current = signal(dailyQuestionFor(new Date()));
  readonly today = this.current.asReadonly();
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
    const next = dailyQuestionFor(now);
    if (this.current().date !== next.date) this.current.set(next);
    window.clearTimeout(this.timer);
    this.timer = window.setTimeout(() => this.refresh(), millisecondsUntilNextStudyDay(now));
  }
}
