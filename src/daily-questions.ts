import { q, type Question } from './curriculum';

interface QuestionSet {
  lessonId: string;
  questions: readonly [Question, Question, Question, Question, Question];
}

const questionSets: readonly QuestionSet[] = [
  {
    lessonId: 'components',
    questions: [
      q('आपने @Component में selector: "app-profile" लिखा है। Parent template में profile कैसे दिखाएँगे?',
        ['<profile />', '<app-profile />', '<app-root.profile />'], 1,
        'Parent के imports में Profile component जोड़ें और उसके selector का tag <app-profile /> इस्तेमाल करें।'),
      q('ProductCard में title = input.required<string>() है। Parent से title भेजने का सही तरीका क्या है?',
        ['<app-product-card [title]="productName()" />', '<app-product-card (title)="productName()" />', '<app-product-card #title />'], 0,
        'input.required() अनिवार्य input बनाता है। Square brackets से Parent expression की value उस input में जाती है।'),
      q('Child को save होने पर Parent को सूचना देनी है। Child में किस API से custom event बनाएँगे?',
        ['computed()', 'input()', 'output()'], 2,
        'Child saved = output() घोषित करके saved.emit() करता है। Parent (saved) से event सुनता है।'),
      q('तीन अलग-अलग screens पर एक जैसा product card चाहिए। UI कहाँ रखें?',
        ['एक reusable component में', 'Angular router के config में', 'एक service के constructor में'], 0,
        'Reusable component में template, styles और UI logic साथ रहते हैं। हर screen उसे import करके इस्तेमाल कर सकती है।'),
      q('ProductCard का price input signal है। Component के TypeScript में उसकी value कैसे पढ़ेंगे?',
        ['this.price.value()', 'this.price()', 'this.price.emit()'], 1,
        'Angular signal input को function की तरह call करके उसकी वर्तमान value पढ़ते हैं।'),
    ],
  },
  {
    lessonId: 'dependency-injection',
    questions: [
      q('आपके दो components को वही CartService चाहिए। उसे app-level पर उपलब्ध कराने के लिए क्या लिखेंगे?',
        ['@Injectable({ providedIn: "root" })', '@Component({ imports: [CartService] })', 'CartService को दोनों templates में रखें'], 0,
        'providedIn: "root" service को root injector में register करता है। दोनों components सामान्यतः उसी root instance को inject करेंगे।'),
      q('Product editor की हर instance को अपना DraftService चाहिए। Provider कहाँ रखें?',
        ['Root injector में', 'Editor component के providers में', 'RouterLink के inputs में'], 1,
        'Component के providers से हर editor instance को अपने element injector से service का अलग instance मिलता है।'),
      q('API_BASE_URL जैसे string config को inject करने के लिए क्या इस्तेमाल करेंगे?',
        ['@Input वाला component', 'Signal का selector', 'InjectionToken<string> और उसके लिए provider'], 2,
        'InjectionToken string जैसे values के लिए नामित token देता है। Provider उस token की actual value तय करता है।'),
      q('AnalyticsService वैकल्पिक है। Provider न मिलने पर inject() से null चाहिए। सही call कौन-सा है?',
        ['inject(AnalyticsService, { optional: true })', 'inject(null, AnalyticsService)', 'inject(AnalyticsService)'], 0,
        'optional: true Angular को missing provider की स्थिति में error की जगह null लौटाने देता है।'),
      q('class field में inject() चलता है। वही call component के सामान्य click handler में क्यों fail कर सकता है?',
        ['Click handler में service हमेशा lazy load होती है', 'inject() को active injection context चाहिए', 'inject() केवल HTML template में चलता है'], 1,
        'Angular component बनाते समय injection context तैयार करता है। बाद में चलने वाले click handler में पहले से inject की हुई field इस्तेमाल करें।'),
    ],
  },
  {
    lessonId: 'lifecycle-hooks',
    questions: [
      q('Parent ने productId input बदल दिया। पिछले और नए value को साथ में देखने के लिए कौन-सा hook है?',
        ['ngOnInit', 'ngOnChanges', 'ngOnDestroy'], 1,
        'ngOnChanges को SimpleChanges मिलता है। उसमें input का previousValue और currentValue मिलते हैं।'),
      q('Component को render करने के बाद उसके अपने view में @ViewChild से मिले element को पहली बार पढ़ना है। कौन-सा hook सही है?',
        ['ngOnChanges', 'ngOnDestroy', 'ngAfterViewInit'], 2,
        'ngAfterViewInit तब चलता है जब component की view initialize हो चुकी हो और view queries पढ़ी जा सकें।'),
      q('Parent से content projection के जरिए आया <ng-content> initialize हो चुका है। कौन-सा hook इस चरण के बाद चलता है?',
        ['ngAfterContentInit', 'ngOnInit', 'ngAfterViewChecked'], 0,
        'ngAfterContentInit projected content initialize होने के बाद एक बार चलता है। View children का अलग hook ngAfterViewInit है।'),
      q('ngOnInit के बाद productId input कई बार बदलता है। ngOnInit कितनी बार चलेगा?',
        ['हर input update पर', 'Component instance में एक बार', 'हर button click पर'], 1,
        'ngOnInit एक बार चलता है। बाद के input changes के लिए ngOnChanges इस्तेमाल कर सकते हैं।'),
      q('एक subscription को component destroy होते ही बंद करना है। Angular का कौन-सा operator lifecycle से जुड़ा cleanup देता है?',
        ['map()', 'distinctUntilChanged()', 'takeUntilDestroyed()'], 2,
        'takeUntilDestroyed() Angular context destroy होने पर observable subscription बंद करता है।'),
    ],
  },
  {
    lessonId: 'directives',
    questions: [
      q('HighlightDirective में selector "[appHighlight]" है। Template में इसे किस तरह लागू करेंगे?',
        ['<p class="appHighlight">Notice</p>', '<p appHighlight>Notice</p>', '<p id="appHighlight">Notice</p>'], 1,
        'Attribute selector appHighlight नाम का attribute ढूँढता है। CSS class और ID उस selector से match नहीं करते।'),
      q('@for से चल रही products list में हर item की unique id है। सही tracking expression क्या है?',
        ['track product.id', 'track products.length', 'track true'], 0,
        'Unique id से Angular item को पहचानता है और list बदलने पर सही DOM node reuse कर सकता है।'),
      q('एक directive को host का background color बदलना है। उसके decorator के host map में कौन-सी key होगी?',
        ['(backgroundColor)', 'ngAfterViewInit', '[style.backgroundColor]'], 2,
        '[style.backgroundColor] होस्ट element की inline style के background-color को bind करता है।'),
      q('List खाली होने पर Angular 21 के @for block के साथ कौन-सा block दिखा सकते हैं?',
        ['@fallback', '@empty', '@else if'], 1,
        '@empty, @for के तुरंत बाद लिखा जाता है और collection में कोई item नहीं होने पर render होता है।'),
      q('आपकी attribute directive किसी element पर लगी है। उसी element के click को directive में पकड़ने के लिए host map की key क्या होगी?',
        ['(click)', '[click]', '[attr.onClick]'], 0,
        'Decorator के host map में (click) event listener है। Handler directive की class में रहता है।'),
    ],
  },
  {
    lessonId: 'one-way-binding',
    questions: [
      q('Component में total = signal(4) है। Template में 4 को text की तरह दिखाने का तरीका क्या है?',
        ['{{ total.set() }}', '[(total)]', '{{ total() }}'], 2,
        'total() signal की value पढ़ता है और {{ }} उसे template text में दिखाता है।'),
      q('Component ने title.set("Orders") चलाया। Template में {{ title() }} क्या दिखाएगा?',
        ['Orders', 'पुरानी value हमेशा दिखेगी', 'title.set'], 0,
        'Template signal को पढ़ता है। Signal update होने के बाद Angular उस binding की नई value render करता है।'),
      q('Template में {{ price() * quantity() }} है। Quantity signal बदलने पर किस हिस्से की value बदलेगी?',
        ['Browser का URL', 'स्क्रीन पर दिखने वाला calculated total', 'Service provider का token'], 1,
        'Template expression signals पढ़ता है। Quantity बदलने पर product की नई value text में दिखती है।'),
      q('दो signals से sum निकालना है और उसे read-only रखना है। कौन-सा विकल्प सही है?',
        ['computed(() => first() + second())', 'signal(first() + second()) और कभी update न करें', 'inject(first)'], 0,
        'computed() dependency signals बदलने पर अगली read के लिए derived result दोबारा निकालता है।'),
      q('Parent [count]="count()" से child को value देता है। Child की local state बदलने से Parent का signal क्या होगा?',
        ['उसी पल Parent का signal बदल जाएगा', 'Parent का signal undefined हो जाएगा', 'Parent का signal वैसा ही रहेगा'], 2,
        'यह binding Parent से Child की ओर है। वापस सूचना के लिए Child output या two-way model binding चाहिए।'),
    ],
  },
  {
    lessonId: 'property-binding',
    questions: [
      q('Form invalid होने पर Save button disable रखना है। सही template कौन-सा है?',
        ['<button [disabled]="form.invalid">Save</button>', '<button (disabled)="form.invalid">Save</button>', '<button disabled="false">Save</button>'], 0,
        '[disabled] expression की boolean value DOM property को देता है। Invalid form पर true से button disable होता है।'),
      q('imageUrl signal से img की src property सेट करनी है। सही binding क्या है?',
        ['(src)="imageUrl()"', '[src]="imageUrl()"', '#src="imageUrl()"'], 1,
        '[src] signal की value image element की src property में लिखता है।'),
      q('Order table में expanded state को aria-expanded HTML attribute में bind करना है। कौन-सा विकल्प सही है?',
        ['(aria-expanded)="expanded()"', '[style.aria-expanded]="expanded()"', '[attr.aria-expanded]="expanded()"'], 2,
        'attr. prefix HTML attribute set करता है। expanded() बदलने पर attribute भी update होगा।'),
      q('Selected item पर active CSS class लगानी है। कौन-सा expression सही है?',
        ['[class.active]="selected()"', '(class.active)="selected()"', '[style.active]="selected()"'], 0,
        '[class.active] true पर class जोड़ता और false पर हटाता है।'),
      q('Child में stock = input.required<number>() है। Parent से 5 एक number की तरह कैसे भेजेंगे?',
        ['stock="5"', '[stock]="5"', '(stock)="5"'], 1,
        '[stock]="5" number expression evaluate करता है। stock="5" static text value देता है।'),
    ],
  },
  {
    lessonId: 'event-binding',
    questions: [
      q('Save button दबाते ही saveOrder() चलाना है। सही HTML कौन-सा है?',
        ['<button [click]="saveOrder()">Save</button>', '<button (click)="saveOrder()">Save</button>', '<button {{click}}="saveOrder()">Save</button>'], 1,
        '(click) browser का click event सुनता है और event होने पर saveOrder() call करता है।'),
      q('Child ने orderSaved.emit(orderId) चलाया। Parent handler को orderId कैसे मिलेगा?',
        ['(orderSaved)="onSaved($event)"', '[orderSaved]="onSaved(orderId)"', '(click)="onSaved(this)"'], 0,
        'Custom output में $event वह value है जो Child ने emit की है। इस उदाहरण में वह orderId है।'),
      q('Input में केवल Escape दबाने पर close() चलाना है। कौन-सा listener लिखेंगे?',
        ['(keyup.enter)="close()"', '[keyup.escape]="close()"', '(keyup.escape)="close()"'], 2,
        '(keyup.escape) Escape key के keyup event को filter करता है।'),
      q('Component के event handler में click का MouseEvent पास करना है। Template में क्या लिखेंगे?',
        ['(click)="inspect($event)"', '(click)="inspect($index)"', '[click]="inspect(MouseEvent)"'], 0,
        '$event Angular template में वास्तविक browser event होता है। inspect() उसे MouseEvent के रूप में receive कर सकता है।'),
      q('Parent ने (removed) bind किया है। Child कौन-सा statement चलाए ताकि Parent तक id पहुँचे?',
        ['this.removed.set(id)', 'this.removed.emit(id)', 'this.removed.update(id)'], 1,
        'output() से बने event पर emit() call करने से Parent listener को payload मिलता है।'),
    ],
  },
  {
    lessonId: 'two-way-binding',
    questions: [
      q('आपकी template में [(ngModel)]="city" है। User ने field में Pune लिखा। Component की city value क्या होगी?',
        ['पुरानी value', 'Pune', 'undefined'], 1,
        'Two-way binding user की typing को component की city property में वापस लिखती है।'),
      q('[(ngModel)]="city" को property और event में अलग लिखना हो तो कौन-सा जोड़ा सही है?',
        ['[ngModel]="city" और (ngModelChange)="city = $event"', '(ngModel)="city" और [ngModelChange]="city"', '[city]="ngModel" और (cityChange)="ngModel"'], 0,
        'ngModel value को input में देता है। ngModelChange नई value को city में वापस लिखता है।'),
      q('Custom counter में count = model(0) है। Parent का count signal counter के साथ दोनों दिशाओं में कैसे जुड़ेगा?',
        ['count="total()"', '[count]="total()"', '[(count)]="total"'], 2,
        'Two-way model binding में Parent का writable signal सीधे pass करें। Angular उसके updates को दोनों दिशाओं में sync करता है।'),
      q('Standalone component में ngModel directive इस्तेमाल करते समय FormsModule कहाँ जोड़ेंगे?',
        ['Component के imports में', 'Component के styles में', 'Router path में'], 0,
        'Component के imports में FormsModule जोड़ने से template को ngModel directive मिलती है।'),
      q('Child में model() से quantity input बनता है। Angular corresponding output किस नाम से बनाता है?',
        ['quantityUpdated', 'quantityChange', 'changeQuantity'], 1,
        'Model input के नाम के अंत में Change जुड़ता है। quantity के लिए generated output quantityChange है।'),
    ],
  },
  {
    lessonId: 'lazy-loading',
    questions: [
      q('Analytics page को तभी load करना है जब उसका route खुले। Route definition में क्या इस्तेमाल करेंगे?',
        ['component: Analytics और static import', 'loadComponent: () => import("./analytics").then(m => m.Analytics)', 'data: { lazy: true }'], 1,
        'loadComponent के साथ dynamic import feature का code अलग chunk में रखने देता है।'),
      q('Admin feature में कई child routes हैं। पूरी route list on demand मँगाने के लिए कौन-सा option है?',
        ['loadChildren', 'component', 'redirectTo'], 0,
        'loadChildren एक अलग file से feature routes का array lazily load कर सकता है।'),
      q('बिना preloading के आपने Home reload किया, फिर पहली बार Reports खोला। नया JS request कहाँ देखेंगे?',
        ['Elements tab के Styles में', 'Console में हर बार अपने-आप', 'DevTools के Network tab में'], 2,
        'Network tab JavaScript requests दिखाता है। Lazy route खुलने पर अलग chunk का request दिख सकता है।'),
      q('Lazy Reports route को PreloadAllModules strategy के साथ configure किया है। Reports का code कब आ सकता है?',
        ['Initial navigation के बाद background में भी', 'केवल Reports click होने के बाद', 'केवल browser refresh के समय'], 0,
        'Preloading strategy lazy chunks को background में मँगा सकती है, ताकि बाद की navigation जल्दी खुले।'),
      q('Same page के अंदर heavy chart को viewport में आने पर load करना है। Route बदले बिना कौन-सा template block काम आएगा?',
        ['@for (chart of charts)', '@defer (on viewport)', '@switch (route)'], 1,
        '@defer (on viewport) chart दिखाई देने की स्थिति पर deferred content load कर सकता है।'),
    ],
  },
];

const questionBank = questionSets[0].questions.flatMap((_, position) =>
  questionSets.map(({ lessonId, questions }) => ({
    id: lessonId + ':' + (position + 1),
    lessonId,
    question: questions[position],
  })),
);

const millisecondsPerDay = 86_400_000;
const firstDay = Date.UTC(2026, 11, 7);
const studyTimeZone = 'Asia/Kolkata';
const keyFormatter = new Intl.DateTimeFormat('en-GB', {
  year: 'numeric', month: '2-digit', day: '2-digit', timeZone: studyTimeZone,
});
const labelFormatter = new Intl.DateTimeFormat('en-IN', {
  weekday: 'short', day: 'numeric', month: 'short', timeZone: studyTimeZone,
});

export function studyDateKey(now: Date): string {
  const dateParts = Object.fromEntries(keyFormatter.formatToParts(now).map(part => [part.type, part.value]));
  return dateParts['year'] + '-' + dateParts['month'] + '-' + dateParts['day'];
}

export function dailyQuestionFor(now: Date) {
  const date = studyDateKey(now);
  const calendarDay = Date.parse(date + 'T00:00:00Z');
  const elapsedDays = Math.floor((calendarDay - firstDay) / millisecondsPerDay);
  const index = ((elapsedDays % questionBank.length) + questionBank.length) % questionBank.length;
  return { ...questionBank[index], date, label: labelFormatter.format(now) };
}

export function millisecondsUntilNextStudyDay(now: Date): number {
  const startOfDay = Date.parse(studyDateKey(now) + 'T00:00:00+05:30');
  return startOfDay + millisecondsPerDay - now.getTime();
}
