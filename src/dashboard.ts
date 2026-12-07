import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { lessonById, lessons } from './curriculum';
import { DailyStudy } from './daily-study';
import { Progress } from './progress';

@Component({
  imports: [RouterLink],
  templateUrl: './dashboard.html',
})
export class Dashboard {
  readonly progress = inject(Progress);
  readonly daily = inject(DailyStudy);
  readonly lessons = lessons;
  readonly dailyLesson = computed(() => lessonById.get(this.daily.today().lessonId));
  readonly dailyAnswered = computed(() =>
    this.progress.dailyAnswers()[this.daily.today().date]?.questionId === this.daily.today().id);
  readonly featured = computed(() => {
    const last = this.progress.lastLesson();
    return (last && !this.progress.completed()[last] ? lessonById.get(last) : undefined)
      ?? this.progress.nextLesson();
  });
  readonly featuredIndex = computed(() => lessons.findIndex(lesson => lesson.id === this.featured()?.id) + 1);
  readonly quizSize = computed(() => Math.min(6, this.progress.completedLessons().length));
}
