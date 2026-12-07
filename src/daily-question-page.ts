import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { lessonById } from './curriculum';
import { DailyStudy } from './daily-study';
import { Progress } from './progress';
import { QuestionCard } from './question-card';

@Component({
  imports: [RouterLink, QuestionCard],
  templateUrl: './daily-question-page.html',
})
export class DailyQuestionPage {
  readonly daily = inject(DailyStudy);
  readonly progress = inject(Progress);
  readonly lessons = lessonById;

  answerFor(date: string, questionId: string): number | null {
    const saved = this.progress.dailyAnswers()[date];
    return saved?.questionId === questionId ? saved.answer : null;
  }
}
