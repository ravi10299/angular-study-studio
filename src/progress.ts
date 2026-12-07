import { Injectable, computed, signal } from '@angular/core';
import { lessonById, lessons, type Question } from './curriculum';
import type { PersonalQuestion } from './daily-questions';
import { nextStudyDate, studyDateKey } from './study-calendar';

interface QuizItem {
  lessonId: string;
  questionIndex: number;
}

interface QuizAttempt {
  items: QuizItem[];
  answers: number[];
}

interface QuizResult {
  correct: number;
  total: number;
}

interface DailyAnswer {
  questionId: string;
  answer: number;
}

interface StudyState {
  completed: Record<string, string>;
  practice: Partial<Record<string, number>>;
  dailyAnswers: Partial<Record<string, DailyAnswer>>;
  personalQuestions: PersonalQuestion[];
  lastLesson: string | null;
  activeQuiz: QuizAttempt | null;
  revisionCount: Record<string, number>;
  quizCount: number;
  lastResult: QuizResult | null;
  bestResult: QuizResult | null;
}

const storageKey = 'angular-study-studio:v1';
const initial = (): StudyState => ({
  completed: {}, practice: {}, dailyAnswers: {}, personalQuestions: [],
  lastLesson: null, activeQuiz: null, revisionCount: {},
  quizCount: 0, lastResult: null, bestResult: null,
});

@Injectable({ providedIn: 'root' })
export class Progress {
  private readonly state = signal(this.read() ?? initial());
  readonly canSave = signal(true);
  readonly completed = computed(() => this.state().completed);
  readonly completedLessons = computed(() => lessons.filter(lesson => Boolean(this.completed()[lesson.id])));
  readonly percent = computed(() => Math.round(this.completedLessons().length / lessons.length * 100));
  readonly practice = computed(() => this.state().practice);
  readonly dailyAnswers = computed(() => this.state().dailyAnswers);
  readonly personalQuestions = computed(() => this.state().personalQuestions);
  readonly lastLesson = computed(() => this.state().lastLesson);
  readonly nextLesson = computed(() => lessons.find(lesson => !this.completed()[lesson.id]));
  readonly activeQuiz = computed(() => this.state().activeQuiz);
  readonly quizCount = computed(() => this.state().quizCount);
  readonly lastResult = computed(() => this.state().lastResult);
  readonly bestResult = computed(() => this.state().bestResult);

  constructor() {
    window.addEventListener('storage', event => {
      if (event.key === storageKey || event.key === null) {
        this.state.set(this.read() ?? initial());
      }
    });
  }

  visit(id: string): void {
    this.update(state => ({ ...state, lastLesson: id }));
  }

  complete(id: string): void {
    this.update(state => state.completed[id] ? state : ({
      ...state, completed: { ...state.completed, [id]: new Date().toISOString() },
    }));
  }

  checkPractice(id: string, answer: number): void {
    this.update(state => ({ ...state, practice: { ...state.practice, [id]: answer } }));
  }

  retryPractice(id: string): void {
    this.update(state => {
      const practice = { ...state.practice };
      delete practice[id];
      return { ...state, practice };
    });
  }

  checkDaily(date: string, questionId: string, answer: number): void {
    this.update(state => state.dailyAnswers[date]?.questionId === questionId ? state : ({
      ...state,
      dailyAnswers: { ...state.dailyAnswers, [date]: { questionId, answer } },
    }));
  }

  addPersonalQuestion(lessonId: string, question: Question): string | null {
    let scheduledFor = nextStudyDate(studyDateKey(new Date()));
    const saved = this.update(state => {
      const scheduledDates = new Set(state.personalQuestions.map(item => item.scheduledFor));
      while (scheduledDates.has(scheduledFor)) scheduledFor = nextStudyDate(scheduledFor);

      const item: PersonalQuestion = { id: 'personal:' + scheduledFor, lessonId, question, scheduledFor };
      return { ...state, personalQuestions: [...state.personalQuestions, item] };
    }, true);
    return saved ? scheduledFor : null;
  }

  startQuiz(): void {
    this.update(state => {
      if (state.activeQuiz) return state;

      const items = lessons
        .filter(lesson => Boolean(state.completed[lesson.id]))
        .sort((first, second) =>
          (state.revisionCount[first.id] ?? 0) - (state.revisionCount[second.id] ?? 0))
        .slice(0, 6)
        .map(lesson => ({
          lessonId: lesson.id,
          questionIndex: (state.revisionCount[lesson.id] ?? 0) % lesson.revision.length,
        }));
      return items.length ? { ...state, activeQuiz: { items, answers: [] } } : state;
    });
  }

  answerQuiz(questionIndex: number, answer: number): void {
    this.update(state => {
      const quiz = state.activeQuiz;
      if (!quiz || quiz.answers.length !== questionIndex || questionIndex >= quiz.items.length) return state;
      return { ...state, activeQuiz: { ...quiz, answers: [...quiz.answers, answer] } };
    });
  }

  finishQuiz(): QuizResult | null {
    let result: QuizResult | null = null;
    this.update(state => {
      const quiz = state.activeQuiz;
      if (!quiz || quiz.answers.length !== quiz.items.length) return state;

      const revisionCount = { ...state.revisionCount };
      let correct = 0;
      quiz.items.forEach((item, index) => {
        const lesson = lessonById.get(item.lessonId);
        if (lesson?.revision[item.questionIndex].correct === quiz.answers[index]) correct++;
        revisionCount[item.lessonId] = (revisionCount[item.lessonId] ?? 0) + 1;
      });
      result = { correct, total: quiz.items.length };
      const best = state.bestResult;
      const bestResult = !best || correct / result.total > best.correct / best.total ? result : best;

      return {
        ...state, revisionCount, activeQuiz: null, quizCount: state.quizCount + 1,
        lastResult: result, bestResult,
      };
    });
    return result;
  }

  private read(): StudyState | null {
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return null;
      const parsed: unknown = JSON.parse(raw);
      if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return null;
      return { ...initial(), ...parsed };
    } catch {
      return null;
    }
  }

  private update(change: (state: StudyState) => StudyState, requireStorage = false): boolean {
    const next = change(this.canSave() ? this.read() ?? this.state() : this.state());
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      this.state.set(next);
      this.canSave.set(true);
      return true;
    } catch {
      if (!requireStorage) this.state.set(next);
      this.canSave.set(false);
      return false;
    }
  }
}
