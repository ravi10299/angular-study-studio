import { Component, computed, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { lessonById, lessons, q } from './curriculum';
import { DailyStudy } from './daily-study';
import { Progress } from './progress';
import { studyDateLabel } from './study-calendar';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './my-questions-page.html',
})
export class MyQuestionsPage {
  private readonly progress = inject(Progress);
  private readonly daily = inject(DailyStudy);
  private readonly forms = inject(NonNullableFormBuilder);

  readonly lessons = lessons;
  readonly letters = ['A', 'B', 'C'];
  readonly error = signal('');
  readonly savedDate = signal<string | null>(null);
  readonly form = this.forms.group({
    lessonId: ['', Validators.required],
    prompt: ['', Validators.required],
    options: this.forms.array(this.letters.map(() => this.forms.control('', Validators.required))),
    correct: ['', Validators.required],
    explanation: ['', Validators.required],
  });
  readonly scheduled = computed(() => {
    const today = this.daily.today().date;
    return this.progress.personalQuestions()
      .map(item => ({
        ...item,
        topic: lessonById.get(item.lessonId)?.title,
        dayLabel: studyDateLabel(item.scheduledFor),
        status: item.scheduledFor > today ? 'Scheduled' : item.scheduledFor === today ? 'Today' : 'Published',
      }))
      .sort((first, second) => first.scheduledFor.localeCompare(second.scheduledFor));
  });

  save(): void {
    this.error.set('');
    this.savedDate.set(null);
    const value = this.form.getRawValue();
    const prompt = value.prompt.trim();
    const options = value.options.map(option => option.trim());
    const explanation = value.explanation.trim();
    const correct = this.letters.indexOf(value.correct);

    if (this.form.invalid || !lessonById.has(value.lessonId) || !prompt || !explanation || options.some(option => !option) || correct < 0) {
      this.form.markAllAsTouched();
      this.error.set('Topic, सवाल, तीनों options, सही जवाब और explanation भरें।');
      return;
    }
    if (new Set(options.map(option => option.toLocaleLowerCase())).size !== options.length) {
      this.error.set('तीनों options अलग-अलग होने चाहिए।');
      return;
    }
    const scheduledFor = this.progress.addPersonalQuestion(value.lessonId, q(prompt, options, correct, explanation));
    if (!scheduledFor) {
      this.error.set('इस browser में सवाल save नहीं हुआ। आपका लिखा हुआ सवाल अभी form में है।');
      return;
    }
    this.savedDate.set(studyDateLabel(scheduledFor));
    this.form.reset();
  }
}
