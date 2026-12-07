import { Component, effect, input, output, signal } from '@angular/core';
import { Question } from './curriculum';

@Component({
  selector: 'study-question',
  templateUrl: './question-card.html',
})
export class QuestionCard {
  readonly question = input.required<Question>();
  readonly answered = input<number | null>(null);
  readonly submitted = output<number>();
  readonly selection = signal<number | null>(null);
  readonly letters = ['A', 'B', 'C'];

  constructor() {
    effect(() => {
      if (this.answered() === null) this.selection.set(null);
    });
  }

  check(event: SubmitEvent): void {
    event.preventDefault();
    const answer = this.selection();
    if (answer !== null && this.answered() === null) this.submitted.emit(answer);
  }
}
