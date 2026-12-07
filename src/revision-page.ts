import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { lessonById } from './curriculum';
import { Progress } from './progress';
import { QuestionCard } from './question-card';

@Component({
  imports: [RouterLink, QuestionCard],
  templateUrl: './revision-page.html',
})
export class RevisionPage {
  readonly progress = inject(Progress);
  readonly showResult = signal(false);
  readonly questionIndex = signal(this.resumeIndex());
  readonly quiz = this.progress.activeQuiz;
  readonly quizSize = computed(() => Math.min(6, this.progress.completedLessons().length));
  readonly current = computed(() => {
    const item = this.quiz()?.items[this.questionIndex()];
    const lesson = item ? lessonById.get(item.lessonId) : undefined;
    return item && lesson ? [{ lesson, question: lesson.revision[item.questionIndex] }] : [];
  });
  readonly answered = computed(() => this.quiz()?.answers[this.questionIndex()] ?? null);

  start(): void {
    this.progress.startQuiz();
    this.questionIndex.set(this.resumeIndex());
    this.showResult.set(false);
  }

  next(): void {
    const quiz = this.quiz();
    if (!quiz || this.answered() === null) return;
    if (this.questionIndex() + 1 < quiz.items.length) {
      this.questionIndex.update(index => index + 1);
    } else {
      this.showResult.set(Boolean(this.progress.finishQuiz()));
    }
  }

  private resumeIndex(): number {
    const quiz = this.progress.activeQuiz();
    return quiz ? Math.max(0, Math.min(quiz.answers.length, quiz.items.length - 1)) : 0;
  }
}
