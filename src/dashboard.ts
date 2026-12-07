import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { lessonById, lessons } from './curriculum';
import { Progress } from './progress';

@Component({
  imports: [RouterLink],
  templateUrl: './dashboard.html',
})
export class Dashboard {
  readonly progress = inject(Progress);
  readonly lessons = lessons;
  readonly date = new Intl.DateTimeFormat('en-IN', {
    weekday: 'short', month: 'short', day: 'numeric', timeZone: 'Asia/Kolkata',
  }).format(new Date());
  readonly featured = computed(() => {
    const last = this.progress.lastLesson();
    return (last && !this.progress.completed()[last] ? lessonById.get(last) : undefined)
      ?? this.progress.nextLesson();
  });
  readonly featuredIndex = computed(() => lessons.findIndex(lesson => lesson.id === this.featured()?.id) + 1);
  readonly quizSize = computed(() => Math.min(6, this.progress.completedLessons().length));
}
