import { Component, computed, effect, inject, signal, untracked } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { lessonById, lessons } from './curriculum';
import { Progress } from './progress';
import { QuestionCard } from './question-card';

@Component({
  imports: [RouterLink, QuestionCard],
  templateUrl: './lesson-page.html',
})
export class LessonPage {
  readonly progress = inject(Progress);
  private readonly title = inject(Title);
  private readonly route = inject(ActivatedRoute);
  private readonly param = toSignal(this.route.paramMap, { initialValue: this.route.snapshot.paramMap });
  readonly lesson = computed(() => lessonById.get(this.param().get('id') ?? ''));
  readonly index = computed(() => lessons.findIndex(lesson => lesson.id === this.lesson()?.id));
  readonly previous = computed(() => lessons[this.index() - 1]);
  readonly next = computed(() => lessons[this.index() + 1]);
  readonly total = lessons.length;
  readonly activeFileIndex = signal(0);
  readonly copyStatus = signal('Copy');
  readonly activeFile = computed(() => this.lesson()?.files[this.activeFileIndex()]);
  readonly lines = computed(() => this.activeFile()?.source.split('\n').map(line =>
    line.split(/('.*?'|".*?"|@\w+|\/\/.*$|\b(?:import|from|export|class|readonly|return|const|private|implements|void|if|type|true|false)\b)/g)
      .map(part => ({
        part,
        kind: part.startsWith('//') ? 'comment'
          : /^['"]/.test(part) ? 'string'
          : /^@\w/.test(part) ? 'decorator'
          : /^(import|from|export|class|readonly|return|const|private|implements|void|if|type|true|false)$/.test(part) ? 'keyword'
          : '',
      })),
  ) ?? []);
  readonly setup = signal(false);
  readonly practiceKey = computed(() => this.lesson() ? [this.lesson()!.id] : []);

  constructor() {
    effect(() => {
      const lesson = this.lesson();
      this.activeFileIndex.set(0);
      this.copyStatus.set('Copy');
      this.setup.set(false);
      this.title.setTitle(lesson ? lesson.title + ' | Angular Study Studio' : 'Lesson not found | Angular Study Studio');
      if (lesson) untracked(() => this.progress.visit(lesson.id));
    });
  }

  selectFile(index: number): void {
    this.activeFileIndex.set(index);
    this.copyStatus.set('Copy');
  }

  async copy(): Promise<void> {
    const source = this.activeFile();
    if (!source) return;
    try {
      await navigator.clipboard.writeText(source.source);
      if (this.activeFile() === source) this.copyStatus.set('Copied');
    } catch {
      this.copyStatus.set('Select code to copy');
    }
  }
}
