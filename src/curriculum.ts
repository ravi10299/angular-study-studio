export interface Question {
  prompt: string;
  options: readonly string[];
  correct: number;
  explanation: string;
}

interface ExampleFile {
  name: string;
  source: string;
}

export interface Lesson {
  id: string;
  title: string;
  hint: string;
  icon: string;
  color: string;
  minutes: number;
  intro: string;
  points: readonly { title: string; text: string }[];
  example: string;
  files: readonly ExampleFile[];
  tryIt: string;
  docs: string;
  practice: Question;
  revision: readonly Question[];
}

const file = (name: string, source: string): ExampleFile => ({ name, source: source.trim() });
export const q = (prompt: string, options: string[], correct: number, explanation: string): Question =>
  ({ prompt, options, correct, explanation });

export const standardMain = file('src/main.ts', `
import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app';

bootstrapApplication(App).catch(console.error);
`);

export const lessons: readonly Lesson[] = [
  {
    id: 'components', title: 'Components', icon: 'stack', color: 'mint', minutes: 12,
    hint: 'अपना पहला standalone component बनाइए।',
    intro: 'Component स्क्रीन का एक हिस्सा है। जैसे किसी shop page में Product Card, Cart और Header अलग-अलग components हो सकते हैं। हर component अपने UI और उस UI के data को साथ रखता है।',
    points: [
      { title: 'Class', text: 'TypeScript class में data और actions रखें। इस उदाहरण में name एक signal है। template में name() उसकी अभी की value पढ़ता है।' },
      { title: 'Template', text: 'Template बताता है कि स्क्रीन पर क्या दिखेगा। {{ name() }} signal की value को text में दिखाता है।' },
      { title: 'Selector और imports', text: 'Parent template में <app-greeting> child को दिखाता है। Parent के imports में GreetingComponent जोड़ें ताकि Angular उस selector को पहचान सके।' },
    ],
    example: 'एक root component अपने अंदर एक छोटा greeting component दिखाता है।',
    files: [
      file('src/app.ts', `
import { Component } from '@angular/core';
import { GreetingComponent } from './greeting';

@Component({
  selector: 'app-root',
  imports: [GreetingComponent],
  template: ' <app-greeting /> ',
})
export class App {}
`),
      file('src/greeting.ts', `
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-greeting',
  template: '<h1>नमस्ते, {{ name() }}!</h1>',
})
export class GreetingComponent {
  readonly name = signal('Ravi');
}
`),
      standardMain,
    ],
    tryIt: 'greeting.ts में Ravi की जगह अपना पसंदीदा नाम लिखें। फिर template में एक दूसरा paragraph जोड़ें और ब्राउज़र में बदलाव देखें।',
    docs: 'https://angular.dev/guide/components',
    practice: q('App के template में <app-greeting> उपयोग करने के लिए App में क्या जोड़ेंगे?', ['providers में GreetingComponent', 'imports में GreetingComponent', 'styles में GreetingComponent'], 1, 'Standalone component अपने template में उपयोग किए गए components को imports में जोड़ता है।'),
    revision: [
      q('selector: "app-greeting" किस काम आता है?', ['CSS फ़ाइल का नाम तय करता है', 'Angular को बताता है कि किस HTML tag से component दिखेगा', 'Router URL का नाम तय करता है'], 1, 'App template में <app-greeting> वही tag है जिसे component का selector पहचानता है।'),
      q('अगर title = signal("Angular") है, template में value कैसे पढ़ेंगे?', ['{{ title() }}', '{{ title.set() }}', '{{ signal.title }}'], 0, 'Signal एक getter function है। title() उसकी वर्तमान value लौटाता है।'),
    ],
  },
  {
    id: 'dependency-injection', title: 'Dependency Injection', icon: 'plugs-connected', color: 'lavender', minutes: 15,
    hint: 'Service से साझा logic इस्तेमाल कीजिए।',
    intro: 'मान लीजिए दो components को एक ही price calculator चाहिए। Price calculation को service में रखें। Dependency Injection से Angular उस service का instance component को देता है।',
    points: [
      { title: '@Injectable', text: 'यह decorator Angular को service के बारे में बताता है। providedIn: root से app के root injector में service उपलब्ध होती है।' },
      { title: 'inject()', text: 'Component के field initializer में inject(PriceService) लिखकर Angular से instance लें। Test में इसी dependency की जगह stub provider दे सकते हैं।' },
      { title: 'Logic को साझा करें', text: 'Component UI संभालता है। Service calculation, API calls या shared state जैसे काम संभाल सकती है।' },
    ],
    example: 'PriceService रुपये में कीमत निकालती है। Component वही method इस्तेमाल करके total दिखाता है।',
    files: [
      file('src/app.ts', `
import { Component, inject } from '@angular/core';
import { PriceService } from './price.service';

@Component({
  selector: 'app-root',
  template: '<p>Total: ₹{{ total }}</p>',
})
export class App {
  private readonly prices = inject(PriceService);
  readonly total = this.prices.total(350, 2);
}
`),
      file('src/price.service.ts', `
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class PriceService {
  total(unitPrice: number, quantity: number): number {
    return unitPrice * quantity;
  }
}
`),
      standardMain,
    ],
    tryIt: 'App में quantity 2 से 3 करें। फिर service में एक discount method जोड़कर उसी total पर 10% की छूट दिखाएँ।',
    docs: 'https://angular.dev/guide/di',
    practice: q('App के field initializer में PriceService कैसे लेंगे?', ['inject(PriceService)', 'importProvidersFrom(App)', 'signal(PriceService)'], 0, 'inject() सक्रिय injection context में Angular injector से requested service देता है।'),
    revision: [
      q('providedIn: "root" किस scope में service उपलब्ध कराता है?', ['केवल current HTML element', 'केवल CSS class', 'App के root injector में'], 2, 'Root injector पर provision होने से कई components सामान्यतः service का वही instance साझा कर सकते हैं।'),
      q('Test में असली service की जगह नकली service देने के लिए क्या बदलेंगे?', ['Service के token का provider', 'Component का selector', 'Template की interpolation'], 0, 'Angular जिस provider से service resolve करता है, test उसी token के लिए stub दे सकता है।'),
    ],
  },
  {
    id: 'lifecycle-hooks', title: 'Lifecycle Hooks', icon: 'clock-countdown', color: 'peach', minutes: 15,
    hint: 'Initialization और cleanup समझिए।',
    intro: 'Angular component को बनाता है, उसके inputs और view को जाँचता है, और जरूरत खत्म होने पर उसे हटाता है। Lifecycle hooks आपको इन चरणों पर अपना code चलाने देते हैं।',
    points: [
      { title: 'ngOnChanges', text: 'Angular-bound inputs बदलने पर चलता है। Initial inputs होने पर इसका पहला call ngOnInit से पहले आता है।' },
      { title: 'ngOnInit और ngAfterViewInit', text: 'ngOnInit initial inputs set होने के बाद एक बार चलता है। ngAfterViewInit component की view और child views initialize होने के बाद चलता है।' },
      { title: 'ngOnDestroy', text: 'Component हटने से ठीक पहले चलता है। Timer, listener या subscription के cleanup के लिए इसे इस्तेमाल करें।' },
    ],
    example: 'Timer दिखाई देते ही शुरू होता है। उसे छिपाने पर Angular component हटाता है और timer बंद होता है।',
    files: [
      file('src/app.ts', `
import { Component, signal } from '@angular/core';
import { TimerComponent } from './timer';

@Component({
  selector: 'app-root',
  imports: [TimerComponent],
  template: \`
    <button type="button" (click)="show.set(!show())">Toggle timer</button>
    @if (show()) {
      <app-timer />
    }
  \`,
})
export class App {
  readonly show = signal(true);
}
`),
      file('src/timer.ts', `
import { Component, OnDestroy, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-timer',
  template: '<p>Seconds: {{ seconds() }}</p>',
})
export class TimerComponent implements OnInit, OnDestroy {
  readonly seconds = signal(0);
  private timerId: number | undefined;

  ngOnInit(): void {
    this.timerId = window.setInterval(() => {
      this.seconds.update(value => value + 1);
    }, 1000);
  }

  ngOnDestroy(): void {
    window.clearInterval(this.timerId);
  }
}
`),
      standardMain,
    ],
    tryIt: 'Timer छिपाएँ और फिर दिखाएँ। नया component बनते समय देखें कि seconds दोबारा 0 से शुरू होते हैं।',
    docs: 'https://angular.dev/guide/components/lifecycle',
    practice: q('Component हटते ही interval बंद करने के लिए कौन-सा hook उपयोग करेंगे?', ['ngAfterViewInit', 'ngOnInit', 'ngOnDestroy'], 2, 'ngOnDestroy में interval हटाने से component जाने के बाद उसका timer चलता नहीं रहता।'),
    revision: [
      q('Initial inputs मिलने पर ngOnChanges का पहला call कब आता है?', ['ngOnInit से पहले', 'ngOnDestroy के बाद', 'हर बार ngAfterViewInit के बाद'], 0, 'Angular initial input changes को ngOnInit चलाने से पहले report करता है।'),
      q('View children initialize होने के बाद कौन-सा hook एक बार चलता है?', ['ngOnInit', 'ngAfterViewInit', 'ngOnDestroy'], 1, 'ngAfterViewInit component के view children तैयार होने के बाद चलता है।'),
    ],
  },
  {
    id: 'directives', title: 'Directives', icon: 'magic-wand', color: 'blue', minutes: 14,
    hint: 'Elements में reusable व्यवहार जोड़िए।',
    intro: 'Directive HTML element पर Angular का व्यवहार जोड़ती है। जैसे किसी paragraph को highlight करना। Angular 21 में @if और @for template के built-in control-flow blocks हैं।',
    points: [
      { title: 'Attribute directive', text: 'यह existing element का style या behavior बदलती है। [appHighlight] selector का मतलब है कि appHighlight attribute पर directive लागू होगी।' },
      { title: 'Host bindings', text: 'Decorator के host में style या DOM events बाँध सकते हैं। इस उदाहरण में directive host element का background बदलती है।' },
      { title: 'Control flow', text: 'Visibility के लिए @if और lists के लिए @for उपयोग करें। इनमें standalone imports जोड़ने की जरूरत नहीं होती।' },
    ],
    example: 'जहाँ appHighlight attribute है, वहाँ directive paragraph को highlight करती है।',
    files: [
      file('src/app.ts', `
import { Component } from '@angular/core';
import { HighlightDirective } from './highlight';

@Component({
  selector: 'app-root',
  imports: [HighlightDirective],
  template: \`
    <p appHighlight>आज Components revise करें।</p>
    <p>यह normal paragraph है।</p>
  \`,
})
export class App {}
`),
      file('src/highlight.ts', `
import { Directive } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  host: {
    '[style.backgroundColor]': 'color',
  },
})
export class HighlightDirective {
  readonly color = '#e4f5b2';
}
`),
      standardMain,
    ],
    tryIt: 'दूसरे paragraph पर भी appHighlight लगाकर देखें। फिर directive में color बदलें और दोनों paragraphs पर उसका असर देखें।',
    docs: 'https://angular.dev/guide/directives/attribute-directives',
    practice: q('Custom highlight directive को केवल एक paragraph पर किस तरह लगाएंगे?', ['<p appHighlight>Lesson</p>', '<p class="appHighlight">Lesson</p>', '<p id="appHighlight">Lesson</p>'], 0, '[appHighlight] attribute selector है। इसे उसी नाम के attribute से activate करें।'),
    revision: [
      q('Component के template में custom standalone directive उपयोग करने के लिए क्या जरूरी है?', ['Directive को asset directory में रखना', 'Directive को component imports में जोड़ना', 'Directive का नाम router में जोड़ना'], 1, 'Standalone component imports से Angular पता करता है कि template में कौन-से directives उपलब्ध हैं।'),
      q('Angular 21 में list render करने के लिए built-in block कौन-सा है?', ['@show', '@list', '@for'], 2, '@for collection के हर item के लिए template का block render करता है।'),
    ],
  },
  {
    id: 'one-way-binding', title: 'One-Way Binding', icon: 'arrow-right', color: 'mint', minutes: 10,
    hint: 'Component का data template में दिखाइए।',
    intro: 'One-way binding में data एक दिशा में जाता है। Interpolation में component की value स्क्रीन पर text के रूप में दिखती है। Signal बदलने पर Angular template अपडेट करता है।',
    points: [
      { title: 'Interpolation', text: '{{ expression }} template expression की value को text के रूप में दिखाता है। Signal के लिए {{ course() }} लिखें।' },
      { title: 'Data की दिशा', text: 'Interpolation का flow component से view की तरफ है। Browser में displayed text को edit करने से signal update नहीं होता।' },
      { title: 'Computed value', text: 'computed() दूसरे signals से value निकालता है। Input signal बदलते ही dependent computed value अगले read पर दोबारा calculate होती है।' },
    ],
    example: 'Course और completed lessons की संख्या signals से आती है। Summary computed signal के जरिए दिखाई देती है।',
    files: [
      file('src/app.ts', `
import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
    <h1>{{ course() }}</h1>
    <p>{{ summary() }}</p>
    <button type="button" (click)="completeOne()">Finish one lesson</button>
  \`,
})
export class App {
  readonly course = signal('Angular 21');
  readonly completed = signal(0);
  readonly summary = computed(() => this.completed() + ' of 9 lessons complete');

  completeOne(): void {
    this.completed.update(value => Math.min(value + 1, 9));
  }
}
`),
      standardMain,
    ],
    tryIt: 'Button दबाकर देखें कि completed signal बदलने पर summary भी बदलती है। फिर course की initial value बदलें।',
    docs: 'https://angular.dev/guide/templates/binding',
    practice: q('Signal course की value को heading में text की तरह कैसे दिखाएँगे?', ['<h1>(course)</h1>', '<h1>{{ course() }}</h1>', '<h1 [(course)]="title"></h1>'], 1, 'Interpolation {{ }} text render करती है। course() signal की current value पढ़ता है।'),
    revision: [
      q('summary = computed(() => completed() * 2) में completed बदलने पर क्या होगा?', ['App दोबारा bootstrap होगी', 'Summary अगले read पर नई value देगी', 'computed हमेशा पहली value रखेगा'], 1, 'Computed signal अपने dependencies को track करता है और उनके बदलने पर cached result invalidate करता है।'),
      q('{{ name() }} में data किस दिशा में जाता है?', ['View से component', 'दोनों दिशाओं में', 'Component से view'], 2, 'Interpolation component की value को view में दिखाती है।'),
    ],
  },
  {
    id: 'property-binding', title: 'Property Binding', icon: 'brackets-square', color: 'lavender', minutes: 12,
    hint: 'Square brackets से DOM properties बदलें।',
    intro: 'Property binding से component का data DOM property या child component के input में जाता है। जैसे [disabled] से button enable या disable करना।',
    points: [
      { title: '[property]="expression"', text: 'Angular expression evaluate करता है और value property को देता है। [disabled]="!ready()" boolean को button की disabled property में भेजता है।' },
      { title: 'Attribute binding', text: 'HTML attribute के लिए attr. prefix उपयोग कर सकते हैं। जैसे [attr.aria-label]="label"।' },
      { title: 'Child inputs', text: 'Parent से child में value भेजने के लिए [product]="currentProduct()" लिख सकते हैं, जब child ने product input define किया हो।' },
    ],
    example: 'Checkbox की state बदलने पर Start lesson button की disabled property और aria-label update होते हैं।',
    files: [
      file('src/app.ts', `
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
    <label>
      <input type="checkbox" #readyBox [checked]="ready()"
        (change)="ready.set(readyBox.checked)">
      I am ready
    </label>
    <button type="button" [disabled]="!ready()"
      [attr.aria-label]="ready() ? 'Start lesson' : 'Check I am ready to start'"
      (click)="started.set(true)">
      Start lesson
    </button>
    @if (started()) {
      <p>Lesson started.</p>
    }
  \`,
})
export class App {
  readonly ready = signal(false);
  readonly started = signal(false);
}
`),
      standardMain,
    ],
    tryIt: 'Checkbox check और uncheck करें। Inspect में button की disabled state और aria-label बदलते देखें।',
    docs: 'https://angular.dev/guide/templates/binding',
    practice: q('ready() false होने पर button disable करने के लिए क्या लिखेंगे?', ['(disabled)="!ready()"', 'disabled="!ready()"', '[disabled]="!ready()"'], 2, '[disabled] property binding expression का boolean DOM property को देता है।'),
    revision: [
      q('किस syntax से child के product input को value देंगे?', ['(product)="selected()"', '[product]="selected()"', 'product="{selected()}"'], 1, '[product] parent की selected() value child input को देता है।'),
      q('इस उदाहरण में Angular से aria-label attribute set करने का तरीका क्या है?', ['(aria-label)="label"', '[attr.aria-label]="label"', '[(aria-label)]="label"'], 1, 'attr. prefix Angular को HTML attribute update करने के लिए कहता है।'),
    ],
  },
  {
    id: 'event-binding', title: 'Event Binding', icon: 'cursor-click', color: 'peach', minutes: 12,
    hint: 'Clicks और keyboard events संभालिए।',
    intro: 'Event binding का flow view से component की ओर होता है। User click या keypress करता है, Angular आपका handler चलाता है, और handler state update कर सकता है।',
    points: [
      { title: '(event)="handler()"', text: 'Parentheses Angular को event सुनने के लिए कहते हैं। (click)="addOne()" हर click पर addOne() चलाता है।' },
      { title: '$event', text: 'Event object handler को देना हो तो $event pass करें। Keyboard event में key और modifiers जैसी जानकारी मिलती है।' },
      { title: 'Key filters', text: '(keyup.enter) सिर्फ Enter release होने पर handler चलाता है। इससे handler के अंदर अलग key check की जरूरत नहीं पड़ती।' },
    ],
    example: 'Task input में Enter दबाएँ या Add पर click करें। दोनों actions वही addTask method चलाते हैं।',
    files: [
      file('src/app.ts', `
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
    <label for="task">New task</label>
    <input id="task" #taskInput (keyup.enter)="addTask(taskInput)">
    <button type="button" (click)="addTask(taskInput)">Add</button>

    <ul>
      @for (task of tasks(); track $index) {
        <li>{{ task }}</li>
      }
    </ul>
  \`,
})
export class App {
  readonly tasks = signal<string[]>([]);

  addTask(input: HTMLInputElement): void {
    const task = input.value.trim();
    if (!task) return;

    this.tasks.update(previous => [...previous, task]);
    input.value = '';
  }
}
`),
      standardMain,
    ],
    tryIt: 'Enter और Add बारी-बारी इस्तेमाल करें। अब (keyup.enter) को (keyup) करके देखें कि handler किस समय चल जाता है।',
    docs: 'https://angular.dev/guide/templates/event-listeners',
    practice: q('केवल Enter key छोड़ने पर save() चलाने का syntax कौन-सा है?', ['(keyup.enter)="save()"', '[keyup.enter]="save()"', '(click.enter)="save()"'], 0, 'keyup.enter Angular का key filter है। यह Enter key के keyup event पर expression चलाता है।'),
    revision: [
      q('Handler को वास्तविक browser event देने के लिए template में क्या pass करेंगे?', ['$target', '$event', 'event()'], 1, 'Angular event expression में $event से browser event या emitted payload उपलब्ध कराता है।'),
      q('Native button का click सुनने की सही binding कौन-सी है?', ['[click]="save()"', '[(click)]="save()"', '(click)="save()"'], 2, 'Parentheses event binding हैं। Click होने पर Angular save() call करता है।'),
    ],
  },
  {
    id: 'two-way-binding', title: 'Two-Way Binding', icon: 'arrows-left-right', color: 'blue', minutes: 14,
    hint: 'Form input और component state sync करें।',
    intro: 'Two-way binding में data दोनों तरफ जाता है। Component की value input में दिखती है और user की typing component की value बदल देती है।',
    points: [
      { title: '[(ngModel)]', text: 'Square brackets property binding और parentheses event binding को जोड़ते हैं। Template-driven input के लिए FormsModule import करें।' },
      { title: 'दो दिशाएँ देखें', text: 'नीचे typing से name बदलता है। Reset button name को वापस Ravi करता है और वही value input में लौटती है।' },
      { title: 'Parent और child', text: 'अपने child component में model() से model input घोषित करें। Parent उसे [(name)]="parentName" की तरह bind कर सकता है।' },
    ],
    example: 'नाम बदलते ही greeting बदलती है। Reset करने पर greeting और input दोनों update होते हैं।',
    files: [
      file('src/app.ts', `
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  template: \`
    <label for="name">Your name</label>
    <input id="name" [(ngModel)]="name">
    <button type="button" (click)="reset()">Reset</button>
    <p>नमस्ते, {{ name || 'दोस्त' }}!</p>
  \`,
})
export class App {
  name = 'Ravi';

  reset(): void {
    this.name = 'Ravi';
  }
}
`),
      standardMain,
    ],
    tryIt: 'Input में कोई नया नाम लिखें और greeting देखें। फिर Reset दबाकर component से input की दिशा को भी verify करें।',
    docs: 'https://angular.dev/guide/templates/two-way-binding',
    practice: q('Standalone component में [(ngModel)] उपलब्ध कराने के लिए क्या import करेंगे?', ['RouterOutlet', 'FormsModule', 'NgClass'], 1, 'FormsModule, NgModel directive को template में उपलब्ध कराता है।'),
    revision: [
      q('[(ngModel)] किस तरह काम करता है?', ['सिर्फ input से component', 'सिर्फ component से input', 'Input और component state के बीच दोनों दिशाओं में'], 2, 'Binding value दिखाती है और बदलाव component तक वापस भेजती है।'),
      q('Custom child component में two-way bind होने वाला input किस function से घोषित कर सकते हैं?', ['model()', 'computed()', 'inject()'], 0, 'model() input के साथ उसका change output बनाता है, जिससे parent [(...)] syntax उपयोग कर सकता है।'),
    ],
  },
  {
    id: 'lazy-loading', title: 'Lazy Loading', icon: 'lightning', color: 'mint', minutes: 16,
    hint: 'Route खुलने पर उसका code load कीजिए।',
    intro: 'Lazy loading में किसी feature का JavaScript तब माँगा जाता है जब उसकी जरूरत होती है। जैसे Reports का code पहली बार Reports route खोलने पर load हो।',
    points: [
      { title: 'loadComponent', text: 'Standalone component वाले route में loadComponent के साथ dynamic import() लिखें। Router route activate करते समय उसे load कर सकता है।' },
      { title: 'loadChildren', text: 'कई routes वाले feature के लिए loadChildren से route array को lazily import कर सकते हैं।' },
      { title: 'Network tab', text: 'DevTools के Network tab में पहली बार Reports route खोलें और नया JavaScript chunk देखें। Preloading strategy लागू हो तो download navigation से पहले भी हो सकता है।' },
    ],
    example: 'Home eager है। Reports component एक अलग file से route खुलने पर load होता है।',
    files: [
      file('src/app.ts', `
import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet],
  template: \`
    <nav aria-label="Pages">
      <a routerLink="/">Home</a> |
      <a routerLink="/reports">Reports</a>
    </nav>
    <router-outlet />
  \`,
})
export class App {}
`),
      file('src/app.routes.ts', `
import { Component } from '@angular/core';
import { Routes } from '@angular/router';

@Component({
  selector: 'app-home',
  template: '<h1>Home</h1><p>Open Reports to load that feature.</p>',
})
class HomeComponent {}

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: HomeComponent },
  {
    path: 'reports',
    loadComponent: () =>
      import('./reports').then(module => module.ReportsComponent),
  },
  { path: '**', redirectTo: '' },
];
`),
      file('src/reports.ts', `
import { Component } from '@angular/core';

@Component({
  selector: 'app-reports',
  template: '<h1>Reports</h1><p>This page is loaded on demand.</p>',
})
export class ReportsComponent {}
`),
      file('src/main.ts', `
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

bootstrapApplication(App, {
  providers: [provideRouter(routes)],
}).catch(console.error);
`),
    ],
    tryIt: 'ng serve चलाएँ, DevTools में Network खोलें और cache disable करें। Home refresh करने के बाद Reports खोलें और load हुए नए JavaScript request को ढूँढें।',
    docs: 'https://angular.dev/guide/routing/loading-strategies',
    practice: q('एक standalone Reports page को route के साथ lazy load करने के लिए क्या उपयोग करेंगे?', ['component: ReportsComponent with static import', 'loadComponent with dynamic import()', 'children: []'], 1, 'Dynamic import() Angular build को component अलग chunk में रखने देता है। Router उसे जरूरत पर माँगता है।'),
    revision: [
      q('एक lazy feature के पूरे route array को load करने का option कौन-सा है?', ['loadChildren', 'component', 'pathMatch'], 0, 'loadChildren route configuration का अलग हिस्सा lazily लोड कर सकता है।'),
      q('Preloading बंद है और Reports route पर अभी तक नहीं गए हैं। उसका अलग JS chunk सामान्यतः कब आएगा?', ['App शुरू होने से पहले', 'पहली Reports navigation के दौरान', 'Browser बंद करते समय'], 1, 'Lazy route का loader पहली navigation पर उसके code को माँगता है।'),
    ],
  },
];

export const lessonById = new Map(lessons.map(lesson => [lesson.id, lesson]));
