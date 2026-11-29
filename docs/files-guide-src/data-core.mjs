/**
 * Explanations for src/ (root files), config/, lib/, hooks/, pages/, test/ and e2e/.
 * Part format: [marker, title, explanation HTML, { max }?] — see build.mjs.
 */
export default [
  {
    title: 'src/',
    intro: 'كود التطبيق نفسه. الملفات اللي هنا مباشرة هي نقطة البداية والـ component الأعلى والـ CSS العام.',
    files: [
      {
        p: 'src/main.tsx',
        t: ['entry'],
        d: `<p>نقطة البداية لكود React، وده الملف اللي <code>index.html</code> بيشغّله. بيجهّز React Query ويرسم التطبيق جوّه <code>#root</code>.</p>`,
        parts: [
          [null, 'الاستيرادات', `<p><code>QueryClient</code> و<code>QueryClientProvider</code> من React Query، و<code>StrictMode</code> من React، و<code>createRoot</code> اللي بترسم التطبيق في الصفحة، وبعدين <code>App</code> والـ CSS العام. استيراد <code>./index.css</code> بيخلي Vite يضيف الـ CSS للصفحة.</p>`],
          ['const queryClient', 'إعداد React Query', `<p><code>QueryClient</code> هو الـ cache اللي بيحفظ نتايج طلبات الـ API. و<code>refetchOnWindowFocus: false</code> معناها إنه ما يطلبش المنتج تاني كل ما ترجع للتاب، لأن بيانات المنتج نادرًا ما بتتغيّر.</p>`],
          ['createRoot(', 'رسم التطبيق', `<p>بيجيب <code>#root</code> (العلامة <code>!</code> بتقول لـ TypeScript إنه أكيد موجود) ويرسم جواه <code>App</code>.</p><ul><li><code>StrictMode</code>: وقت التطوير بس، بيشغّل بعض الحاجات مرتين علشان يكشف الأخطاء بدري.</li><li><code>QueryClientProvider</code>: بيخلي أي component جوّه التطبيق يقدر يستخدم <code>useQuery</code>.</li></ul>`],
        ],
      },
      {
        p: 'src/App.tsx',
        t: ['component'],
        d: `<p>الـ component الأعلى. بيعرض الصفحة، ودرج السلة (بيتحمّل لما يتفتح بس)، والإشعارات، وبيزامن السلة بين التابات.</p>`,
        parts: [
          [null, 'الاستيرادات', `<p><code>lazy</code> و<code>Suspense</code> لتحميل الدرج وقت الحاجة، و<code>Toaster</code>، والإعدادات، و<code>selectIsOpen</code> والـ cart store، وصفحة المنتج.</p>`],
          ['const CartDrawer = lazy', 'تحميل الدرج وقت الحاجة', `<p><code>lazy</code> بتخلي Vite يحط كود الدرج في ملف لوحده (chunk)، وما يتحمّلش غير لما يتعرض أول مرة. كده الصفحة الأولى بتتحمّل أسرع.</p>`],
          ['function LazyCartDrawer', 'إظهار الدرج أول مرة', `<p>بيسمع لحالة فتح السلة. أول ما تتفتح، <code>hasOpened</code> بتبقى <code>true</code> وبتفضل كده، فالدرج بيتحمّل ويفضل موجود بعدها (علشان أنيميشن القفل والفتح يشتغل). <code>Suspense</code> بيعرض ولا حاجة (<code>null</code>) لحد ما الكود يتحمّل.</p><p>تعديل الـ state جوّه الـ render (<code>if (isOpen && !hasOpened)</code>) طريقة React بتنصح بيها بدل <code>useEffect</code> علشان ما يحصلش render زيادة.</p>`],
          ['export default function App', 'الـ App', `<p><code>useEffect(syncCartAcrossTabs, [])</code>: أول ما التطبيق يشتغل بيبدأ يسمع لتغييرات السلة من التابات التانية، والدالة بترجّع cleanup بيوقف السمع. وبعدين بيعرض الصفحة بالـ slug اللي في الإعدادات، والدرج، والـ <code>Toaster</code>. <code>&lt;&gt;...&lt;/&gt;</code> اسمها Fragment: بتجمّع العناصر من غير ما تضيف عنصر في الصفحة.</p>`],
        ],
      },
      {
        p: 'src/App.test.tsx',
        t: ['test'],
        d: `<p>اختبار integration للتطبيق كله، بـ <code>fetch</code> وهمي بيرجّع بيانات منتج حقيقية. بيمشي زي المستخدم: يختار، ويضيف، ويعدّل السلة، ويشوف حالات الخطأ.</p>`,
        parts: [
          [null, 'الاستيرادات', `<p>أدوات Testing Library: <code>render</code> (يرسم الـ component)، و<code>screen</code> (يدوّر في الصفحة)، و<code>within</code> (يدوّر جوّه عنصر معيّن)، و<code>waitFor</code>، و<code>userEvent</code> (بيقلّد ضغطات وكتابة حقيقية). ومن Vitest: <code>describe</code> و<code>it</code> و<code>expect</code> و<code>vi</code> (للـ mocks).</p>`],
          ['function renderApp', 'رسم التطبيق للاختبار', `<p>بيعمل <code>QueryClient</code> جديد لكل اختبار، ومن غير إعادة محاولة (<code>retry: false</code>) علشان الاختبار ما يستناش.</p>`],
          ['const price =', 'دوال مساعدة', `<p><code>price</code>: <code>Intl</code> بيحط مسافة خاصة (non-breaking) بين العملة والرقم، فالدالة بتحوّلها لمسافة عادية علشان المقارنة تنجح. و<code>cartButton</code>: بتجيب أول زرار سلة (فيه زرارين: ديسكتوب وموبايل).</p>`],
          ['beforeEach(', 'قبل كل اختبار', `<p>بيفضّي السلة، وبيبدّل <code>fetch</code> بنسخة وهمية بترجّع بيانات المنتج من الـ fixture بـ status 200. كده الاختبار ما بيكلمش السيرفر الحقيقي.</p>`],
          ["describe('Product page", 'الاختبار الأول: البداية', `<p>بيستنى عنوان المنتج (<code>h1</code>) يظهر، ويتأكد إن السعر 160.</p>`],
          ['// 1) No size yet', 'من غير مقاس', `<p>بيضغط Add To Cart من غير ما يختار مقاس، ويتأكد إن رسالة "Please select a size" ظهرت وإن السلة لسه فاضية.</p>`],
          ['// 2) Choose a size', 'اختيار مقاس وإضافة', `<p>بيختار مقاس 40 ويضيف. الزرار بيختفي ومكانه عدّاد قيمته 1، والضغط على + بيخليه 2. وبعدين بيتأكد من عدّاد السلة، ومن بيانات السطر في الـ store (الكمية والسعر والاختيارات)، وإن الإشعار ظهر مرة واحدة بس.</p>`],
          ['// 3)', 'الشيل لحد الصفر', `<p>بيضغط − مرتين، فالسلة بتفضى وزرار Add To Cart بيرجع.</p>`],
          ["it('manages items in the drawer", 'الاختبار التاني: الدرج', `<p>بيختار مقاس 42 ويضغط Checkout Now (بيضيف ويفتح الدرج). بيتأكد من الإجمالي (160)، ويزوّد الكمية (320)، ويمسح المنتج، ويتأكد إن "Your cart is empty" ظهرت وإن العدّاد بقى 0.</p>`],
          ["it('retries 5xx", 'الاختبار التالت: خطأ السيرفر', `<p><code>fetch</code> بيرجّع 500 دايمًا. بيتأكد إن شاشة الخطأ ظهرت بعد 3 محاولات (الأولى ومحاولتين كمان)، وإن زرار Try again موجود. المدة 10 ثواني لأن React Query بيستنى بين المحاولات.</p>`],
          ["it('shows a not-found", 'الاختبار الرابع: المنتج مش موجود', `<p><code>fetch</code> بيرجّع 404. بيتأكد إن "Product not found" ظهرت، وإن الطلب اتبعت مرة واحدة بس (من غير إعادة).</p>`],
        ],
      },
      {
        p: 'src/index.css',
        t: ['style'],
        d: `<p>الـ CSS العام للمشروع كله: Tailwind، والألوان والخطوط والأنيميشنز من Figma، وclasses مخصوصة، والإعدادات الأساسية للصفحة.</p>`,
        parts: [
          [null, 'استيراد Tailwind', `<p>السطر ده بيشغّل Tailwind، فتقدر تستخدم classes زي <code>flex</code> و<code>text-lg</code> في أي component.</p>`],
          ['@theme {', 'الخطوط', `<p>جوّه <code>@theme</code> أي متغير بيتحوّل لـ classes في Tailwind. <code>--font-sans</code> بيبقى الخط الأساسي (<code>font-sans</code>)، و<code>--font-label</code> بيعمل class اسمها <code>font-label</code> لخط Raleway.</p>`],
          ['--color-ink', 'ألوان النصوص', `<p>كل لون اسمه بيقول هو بيُستخدم في إيه، و<code>--color-ink</code> مثلًا بيعمل <code>text-ink</code> و<code>bg-ink</code> و<code>border-ink</code>. كده الـ components ما فيهاش أكواد hex، ولو لون اتغيّر بيتغيّر هنا بس.</p>`],
          ['--color-divider', 'ألوان الخطوط والخلفيات', `<p>ألوان الفواصل والحدود والخلفيات الرمادي، والتعليق جنب كل لون بيقول بيُستخدم فين.</p>`],
          ['--color-star', 'ألوان مميزة', `<p>برتقالي النجوم، وأخضر "متاح"، وأحمر الأخطاء.</p>`],
          ['--ease-out-soft', 'منحنى الحركة', `<p>منحنى بيخلي الأنيميشن يبدأ سريع ويهدى في الآخر، وكل الأنيميشنز بتستخدمه.</p>`],
          ['--animate-fade-in', 'الأنيميشنز', `<p>4 أنيميشنز بتتحوّل لـ classes (<code>animate-fade-in</code> مثلًا): ظهور تدريجي، ودخول من اليمين (درج السلة)، وطلوع من تحت (الإشعارات)، و"bump" (عدّاد السلة بيكبر ويصغر).</p>`],
          ['@keyframes fade-in', 'تفاصيل الحركة', `<p>الـ <code>keyframes</code> بتقول كل أنيميشن بيبدأ منين وبيخلص فين: الشفافية، أو الإزاحة، أو الحجم.</p>`],
          ['@utility page-container', 'class عرض الصفحة', `<p><code>@utility</code> بتعمل class جديدة. <code>page-container</code> بتخلي المحتوى عرضه 1200px بالكتير وفي النص، ومعاه مسافة على الجنبين بتكبر على الشاشات الكبيرة.</p>`],
          ['@utility dashed-rule', 'الخط المتقطع', `<p>الديزاين فيه خط متقطع شرطة 6px وفراغ 6px، و<code>border-style: dashed</code> ما بيتحكمش في الطول ده. فالخط مرسوم بـ gradient: نص أسود ونص شفاف بيتكرر كل 12px. وعلى الشاشات عالية الدقة الخط بيبقى 0.5px زي الديزاين.</p>`],
          ['@utility defer-render', 'تأجيل الرسم', `<p><code>content-visibility: auto</code> بتخلي المتصفح ما يرسمش القسم غير لما يقرب من الشاشة، وده بيسرّع أول تحميل. و<code>contain-intrinsic-size</code> بتحجز مكان تقديري علشان الـ scroll ما يتنططش.</p>`],
          ['@layer base', 'الإعدادات الأساسية', `<ul><li><code>scroll-behavior: smooth</code>: الـ scroll للينكات زي <code>#reviews</code> بيبقى ناعم.</li><li>الـ body بخلفية بيضا وخط الصفحة ولون النص الأساسي.</li><li><code>:focus-visible</code>: إطار واضح حوالين العنصر لما تتنقل بالكيبورد بس، مش بالماوس.</li><li>شكل الإيد على أي زرار مش معطّل.</li></ul>`],
          ['@media (prefers-reduced-motion', 'تقليل الحركة', `<p>لو المستخدم مفعّل "تقليل الحركة" في نظامه (بعض الناس الحركة بتتعبهم)، كل الأنيميشنز والانتقالات بتخلص فورًا تقريبًا.</p>`],
        ],
      },
      {
        p: 'src/vite-env.d.ts',
        t: ['types'],
        d: `<p>ملف تعريف أنواع بس، ما بيتحوّلش لكود وما بيدخلش في الـ bundle. وظيفته يعرّف TypeScript بالحاجات اللي Vite بيضيفها للمشروع. لو أضفت متغير بيئة جديد يبدأ بـ <code>VITE_</code>، ضيفه هنا كمان.</p>`,
        parts: [
          [null, 'أنواع Vite', `<p>بيضيف أنواع Vite الأساسية: TypeScript تعرف إن <code>import.meta.env</code> موجود، وتقبل استيراد ملفات زي <code>.svg</code> و<code>.png</code> و<code>.css</code>، وتعرف المتغيرات الجاهزة زي <code>import.meta.env.MODE</code> و<code>DEV</code>.</p>`],
          ['interface ImportMetaEnv', 'متغيرات البيئة بتاعة المشروع', `<p>بيعلن عن <code>VITE_API_BASE_URL</code>، فالـ autocomplete تشتغل لما تكتب <code>import.meta.env.</code>، وTypeScript تعرف إن نوعه <code>string</code>. علامة <code>?</code> معناها إنه ممكن يكون مش موجود، وده اللي بيخلي <code>env.ts</code> يتأكد منه. و<code>readonly</code> معناها إنك ما تقدرش تغيّر قيمته في الكود.</p>`],
          ['interface ImportMeta {', 'ربط النوع بـ import.meta', `<p>بيقول لـ TypeScript إن <code>import.meta.env</code> نوعه <code>ImportMetaEnv</code> اللي فوق. TypeScript بتدمج الـ interface ده مع تعريف Vite الأصلي (اسمها declaration merging)، فبيتضاف عليه مش بيستبدله.</p>`],
        ],
      },
    ],
  },
  {
    title: 'src/config/',
    intro: 'الإعدادات العامة للتطبيق في مكان واحد.',
    files: [
      {
        p: 'src/config/env.ts',
        t: ['config'],
        d: `<p>بيقرا رابط الـ API من متغيرات البيئة ويتأكد إنه موجود، ويجمعه مع إعدادات المتجر في object واحد اسمه <code>env</code> بيستخدمه باقي الكود.</p>`,
        parts: [
          [null, 'الاستيراد', `<p>بيستورد إعدادات المتجر الثابتة علشان يضمّها لـ <code>env</code>.</p>`],
          ['function required', 'دالة required', `<p>بتاخد اسم متغير (و<code>keyof ImportMetaEnv</code> معناها إنها ما تقبلش غير الأسماء المتعرّفة في <code>vite-env.d.ts</code>). لو القيمة مش نص أو فاضية، بترمي خطأ بيقولك تضيفها فين، بدل ما التطبيق يشتغل برابط غلط من غير ما حد ياخد باله. ولو موجودة بترجّعها من غير مسافات.</p>`],
          ['export const env', 'الـ object النهائي', `<p><code>env</code> فيه رابط الـ API وكل إعدادات المتجر (الـ <code>...store</code> بتنسخ كل حقول <code>store</code> هنا). <code>as const</code> بتخلي كل القيم للقراية بس.</p>`],
          ['export const MAX_QUANTITY_PER_LINE', 'أقصى كمية', `<p>أقصى عدد قطع من نفس المنتج في السلة (10)، لما الـ API ما بيتابعش المخزون.</p>`],
        ],
      },
      {
        p: 'src/config/store.ts',
        t: ['config'],
        d: `<p>إعدادات المتجر الثابتة واللي مش سرية. <b>لو عاوز تعرض منتج تاني، غيّر <code>productSlug</code> هنا.</b></p>`,
        parts: [
          [null, 'ليه ملف لوحده', `<p>التعليق بيشرح إن الإعدادات دي مش سرية ونادرًا ما بتتغيّر، فمكانها الكود مش متغيرات البيئة. والملف عمدًا ما بيستخدمش <code>import.meta.env</code>، علشان اختبارات Playwright (اللي بتشتغل على Node) تقدر تستورده.</p>`],
          ['storeSlug', 'القيم', `<ul><li><code>storeSlug</code>: اسم المتجر في رابط الـ API.</li><li><code>productSlug</code>: المنتج اللي الصفحة بتعرضه.</li><li><code>currency</code>: العملة في تنسيق الأسعار (جنيه مصري).</li><li><code>locale</code>: لغة تنسيق الأرقام والتواريخ.</li></ul>`],
        ],
      },
    ],
  },
  {
    title: 'src/lib/',
    intro: 'دوال مساعدة عامة ملهاش علاقة بـ React ولا بأي feature، فسهل تختبرها وتستخدمها في أي مكان.',
    files: [
      {
        p: 'src/lib/cn.ts',
        t: ['logic'],
        d: `<p>دالة صغيرة بتجمع أسماء الـ CSS classes وتشيل أي قيمة فاضية، علشان تكتب classes بشروط بسهولة.</p>`,
        parts: [
          [null, 'نوع القيم', `<p><code>ClassValue</code>: القيم المسموحة نص، أو <code>false</code>، أو <code>null</code>، أو <code>undefined</code>. ده بيخليك تكتب <code>isActive && 'active'</code>، ولو الشرط غلط القيمة بتبقى <code>false</code>.</p>`],
          ['export const cn', 'الدالة', `<p><code>...classes</code> بتاخد أي عدد من القيم. <code>filter(Boolean)</code> بتشيل أي قيمة فاضية أو <code>false</code>، و<code>join(' ')</code> بتجمع الباقي بمسافات. مثال: <code>cn('btn', false, 'big')</code> بترجّع <code>"btn big"</code>.</p>`],
        ],
      },
      {
        p: 'src/lib/format.ts',
        t: ['logic'],
        d: `<p>كل تنسيق الأرقام والأسعار والتواريخ في التطبيق، بـ <code>Intl</code> المدمج في المتصفح وحسب العملة واللغة اللي في الإعدادات.</p>`,
        parts: [
          [null, 'الاستيراد', `<p>بياخد العملة والـ locale من <code>env</code>.</p>`],
          ['const wholePriceFormatter', 'منسّقات الأسعار', `<p>اتنين: واحد للأرقام الصحيحة من غير كسور (<code>maximumFractionDigits: 0</code>)، وواحد بكسرين بالظبط. الـ formatters بتتعمل مرة واحدة بره الدوال، لأن عمل <code>Intl.NumberFormat</code> جديد في كل مرة بطيء.</p>`],
          ['const compactFormatter', 'منسّقات الأرقام', `<p><code>compact</code> بيكتب 1200 كـ "1.2K"، و<code>integerFormatter</code> بيحط فواصل الآلاف (1,238).</p>`],
          ['const dateTimeFormatter', 'منسّق التاريخ', `<p>بيكتب التاريخ بالشكل ده: "July 2, 2020, 3:29 PM".</p>`],
          ['export const formatPrice', 'دوال التنسيق', `<p><code>formatPrice</code> بتختار المنسّق حسب الرقم: 160 بتتكتب من غير كسور، و160.5 بتتكتب 160.50 (عمرها ما تكتب 160.5). وتحتها <code>formatCompact</code> و<code>formatInteger</code> و<code>formatDateTime</code> (بتحوّل نص التاريخ لـ <code>Date</code> الأول).</p>`],
          ['export const pluralize', 'الجمع', `<p>بتحط <code>s</code> لو العدد مش 1: "1 item" و"3 items". بيستخدمها زرار السلة في الـ label بتاعه.</p>`],
          ['export const formatRating', 'التقييم', `<p>رقم عشري واحد دايمًا: 4.6 أو 5.0.</p>`],
          ['export const toTitleCase', 'أول حرف كبير', `<p>الـ regex <code>/\\S+/g</code> بيلقط كل كلمة، وبيكبّر أول حرف فيها: "royal brown" تبقى "Royal Brown". بيستخدمها الـ mapper لأسماء الألوان والتصنيفات.</p>`],
        ],
      },
      {
        p: 'src/lib/htmlToText.ts',
        t: ['logic'],
        d: `<p>الوصف بييجي من الـ API كـ HTML. الملف ده بيحوّله لفقرة نص عادية بأمان، من غير ما أي HTML يتحقن في الصفحة.</p>`,
        parts: [
          [null, 'الثوابت والدوال الصغيرة', `<ul><li><code>BLOCK_SELECTOR</code>: العناصر اللي كل واحد فيها بيبقى جملة (فقرة، أو بند في قايمة، أو عنوان).</li><li><code>SENTENCE_END</code>: regex بيشوف الجملة بتنتهي بعلامة ترقيم ولا لأ.</li><li><code>normalizeWhitespace</code>: بتحوّل أي مسافات متكررة أو سطور جديدة لمسافة واحدة.</li><li><code>endSentence</code>: بتحط نقطة في آخر الجملة لو مفيش علامة ترقيم.</li></ul>`],
          ['export function htmlToPlainText', 'الدالة وفكرة الأمان', `<p><code>DOMParser</code> بيحوّل النص لـ document خامل: السكربتات ما بتشتغلش والصور ما بتتحمّلش. وبعد كده بنقرا <code>textContent</code> بس (النص من غير tags)، فمستحيل كود خبيث يتنفّذ.</p>`],
          ['const blocks', 'اختيار العناصر', `<p>بيجيب كل العناصر، وبيسيب "الأوراق" بس، يعني العنصر اللي جواه مفيش عنصر تاني من نفس النوع. كده <code>&lt;li&gt;&lt;p&gt;Once&lt;/p&gt;&lt;/li&gt;</code> بيتقري مرة واحدة مش مرتين. ولو مفيش أي عنصر خالص، بيستخدم الـ body كله.</p>`],
          ['return sources', 'تجميع النص', `<p>لكل عنصر: ياخد النص ويظبط المسافات، ويشيل الفاضي، ويحط نقطة في الآخر، وبعدين يجمّعهم بمسافة. النتيجة زي: "Made with leather. Nappa finish."</p>`],
        ],
      },
      {
        p: 'src/lib/htmlToText.test.ts',
        t: ['test'],
        d: `<p>اختبارات <code>htmlToPlainText</code>، ومنها اختبارات أمان بتتأكد إن الكود الخبيث ما بيعدّيش.</p>`,
        parts: [
          [null, 'الاستيرادات', `<p>دوال Vitest، والدالة اللي بتتختبر.</p>`],
          ["it('flattens", 'القوايم والفقرات', `<p>قايمة بندين وفقرة بيبقوا 3 جمل ورا بعض، وكل جملة بنقطة (والجملة اللي بتنتهي بـ <code>!</code> بتفضل زي ما هي).</p>`],
          ["it('drops empty", 'الفقرات الفاضية', `<p>الفقرات اللي فيها <code>&lt;br&gt;</code> أو مسافة بس بتتشال، و<code>&amp;nbsp;</code> و<code>&amp;amp;</code> بيتحوّلوا لمسافة و<code>&amp;</code>.</p>`],
          ["it('never executes", 'الأمان', `<p>HTML فيه <code>onclick</code> و<code>&lt;script&gt;</code> و<code>&lt;img onerror&gt;</code>. النتيجة نص بس، ومفيهاش أي <code>&lt;</code>. نص <code>alert(1)</code> اللي جوّه السكربت بيظهر كنص عادي، بس عمره ما بيتنفّذ.</p>`],
          ["it('does not read", 'العناصر المتداخلة', `<p><code>&lt;p&gt;</code> جوّه <code>&lt;li&gt;</code> بيتقري مرة واحدة.</p>`],
          ["it('falls back", 'نص من غير عناصر', `<p>لو النص مفيهوش فقرات خالص، بياخد النص كله.</p>`],
        ],
      },
      {
        p: 'src/lib/http.ts',
        t: ['logic'],
        d: `<p>غلاف بسيط حوالين <code>fetch</code>: بيطلب JSON، وبيرمي خطأ فيه رقم الـ status لو الطلب فشل، وبيلغي الطلب لو أخد أكتر من 10 ثواني.</p>`,
        parts: [
          [null, 'كلاس HttpError', `<p>نوع خطأ مخصوص فيه <code>status</code> (زي 404 أو 500). React Query بتستخدمه علشان تقرر تعيد المحاولة ولا لأ، وشاشة الخطأ بتستخدم <code>isNotFound</code> علشان تعرض "المنتج مش موجود". <code>readonly</code> معناها إن الـ status ما يتغيّرش بعد ما الخطأ يتعمل.</p>`],
          ['const DEFAULT_TIMEOUT_MS', 'مدة الانتظار', `<p>10 ثواني. <code>10_000</code> هي نفسها 10000، والـ <code>_</code> بس علشان الرقم يتقري أسهل.</p>`],
          ['function anySignal', 'دمج إشارات الإلغاء', `<p>بتاخد كذا <code>AbortSignal</code> وترجّع إشارة واحدة بتتلغي لو أي واحدة منهم اتلغت. لو المتصفح فيه <code>AbortSignal.any</code> بتستخدمها، وإلا بتعمل نفس الحكاية بإيدها: <code>AbortController</code> جديد بيسمع لكل إشارة. ده علشان Safari وFirefox القدام.</p>`],
          ['function timeoutSignal', 'إشارة الـ timeout', `<p>إشارة بتتلغي لوحدها بعد مدة. بتستخدم <code>AbortSignal.timeout</code> لو موجودة، وإلا <code>setTimeout</code> بيلغي <code>AbortController</code>.</p>`],
          ['export async function getJson', 'الدالة الأساسية', `<p><code>&lt;T&gt;</code> معناها إن اللي بيستدعيها بيحدد نوع البيانات الراجعة. بتعمل إشارة timeout، ولو فيه إشارة جاية من React Query (بتتلغي لو الـ component اتشال) بتدمجهم. وبتطلب الرابط مع header بيقول إنها عاوزة JSON.</p>`],
          ['if (!response.ok)', 'النتيجة', `<p>لو الـ status مش ناجح (مش بين 200 و299) بترمي <code>HttpError</code>. وإلا بتحوّل الرد لـ JSON وترجّعه.</p>`],
        ],
      },
      {
        p: 'src/lib/toast/toast.store.ts',
        t: ['store'],
        d: `<p>قايمة الإشعارات الصغيرة اللي بتظهر تحت الشاشة. معمولة من غير React، علشان أي جزء في الكود يقدر يستدعي <code>toast('رسالة')</code>. الجزء اللي بيعرضها هو <code>components/ui/Toaster.tsx</code>.</p>`,
        parts: [
          [null, 'الاستيراد', `<p><code>createStore</code> من <code>zustand/vanilla</code>: نسخة Zustand اللي ما بتحتاجش React.</p>`],
          ['export interface Toast', 'شكل الإشعار', `<p>كل إشعار ليه <code>id</code>، ورسالة، وزرار اختياري (<code>action</code>) فيه نص ودالة بتشتغل لما تضغطه، زي "View cart".</p>`],
          ['export interface ToastState', 'شكل الـ store', `<p>قايمة الإشعارات، و<code>show</code> بتضيف إشعار (و<code>Omit&lt;Toast, 'id'&gt;</code> معناها إنك تبعت كل حاجة غير الـ id لأنه بيتعمل لوحده)، و<code>dismiss</code> بتشيل إشعار.</p>`],
          ['let nextId', 'عدّاد الـ IDs', `<p>كل إشعار جديد بياخد رقم أكبر من اللي قبله.</p>`],
          ['export const toastStore', 'إنشاء الـ store', `<p><code>set</code> بتغيّر الـ state، و<code>get</code> بتقرا الـ state الحالي.</p>`],
          ['show: (toast', 'show', `<p>بتاخد رقم جديد، وبتسيب آخر 2 إشعارات بس (<code>slice(-2)</code>) وتضيف الجديد في الآخر، فبيبقى فيه 3 بالكتير. وبعدين <code>setTimeout</code> بيشيل الإشعار بعد المدة (3.5 ثانية افتراضيًا).</p>`],
          ['dismiss: (id)', 'dismiss', `<p>بتعمل قايمة جديدة من غير الإشعار ده. (Zustand محتاج قايمة جديدة مش تعديل على القديمة علشان يعرف إن فيه تغيير.)</p>`],
          ['export const toast =', 'الدالة السهلة toast()', `<p>اختصار: <code>toast('رسالة', زرار)</code> بدل ما تكتب <code>toastStore.getState().show(...)</code>.</p>`],
        ],
      },
      {
        p: 'src/lib/toast/toast.store.test.ts',
        t: ['test'],
        d: `<p>اختبارات قايمة الإشعارات، وبتستخدم fake timers علشان تقدّم الوقت من غير ما تستنى فعلًا.</p>`,
        parts: [
          [null, 'الإعداد', `<p><code>messages</code> بترجّع نصوص الإشعارات الموجودة دلوقتي.</p>`],
          ['beforeEach(', 'قبل وبعد كل اختبار', `<p><code>vi.useFakeTimers()</code> بيخلي <code>setTimeout</code> وهمي، فتقدر تقدّم الوقت بـ <code>advanceTimersByTime</code>. وبيفضّي القايمة، وبعد كل اختبار بيرجّع الوقت الحقيقي.</p>`],
          ["it('queues", 'الإضافة', `<p><code>toast()</code> بتضيف إشعار بالرسالة والزرار.</p>`],
          ["it('keeps at most 3", 'الحد الأقصى', `<p>4 إشعارات ورا بعض، فبيفضل آخر 3 بس، والأول بيتشال.</p>`],
          ["it('auto-dismisses", 'الاختفاء', `<p>إشعار مدته ثانية واحدة بيختفي بعد ثانية، والتاني لسه موجود. وبعدين <code>dismiss</code> بتشيل التاني بإيدك.</p>`],
          ["it('removes the default", 'المدة الافتراضية', `<p>عند 3.499 ثانية الإشعار لسه موجود، وعند 3.5 بيختفي بالظبط.</p>`],
        ],
      },
    ],
  },
  {
    title: 'src/hooks/',
    intro: 'Hooks عامة تقدر تستخدمها في أي مكان، وما تعرفش حاجة عن الـ features.',
    files: [
      {
        p: 'src/hooks/useCountdown.ts',
        t: ['hook'],
        d: `<p>بيرجّع الوقت الباقي بصيغة <code>HH:MM</code> لحد وقت معيّن، والافتراضي نص الليل. بيستخدمه العدّاد اللي في الشريط الأسود فوق.</p>`,
        parts: [
          [null, 'الاستيراد ودالة pad', `<p><code>pad</code> بتحط صفر قدام الرقم لو رقم واحد: 5 تبقى "05".</p>`],
          ['function endOfToday', 'نص الليل', `<p>بتنسخ التاريخ الحالي، و<code>setHours(24, 0, 0, 0)</code> بتوديه لنص الليل الجاي بالظبط.</p>`],
          ['export function useCountdown', 'الـ hook', `<p><code>now</code> الوقت الحالي، وبيتحسب أول مرة بس (الدالة جوّه <code>useState</code>).</p>`],
          ['useEffect(', 'التحديث الدوري', `<p>كل 15 ثانية بيحدّث <code>now</code>، فالـ component بيترسم تاني. العرض بالدقايق، فمفيش داعي يتحدّث كل ثانية. والـ cleanup بيوقف التحديث لما الـ component يتشال.</p>`],
          ['const deadline', 'الحساب', `<p>بيحسب الدقايق الباقية (ومش أقل من صفر)، ويقسمهم ساعات ودقايق، ويرجّعهم زي "07:45".</p>`],
        ],
      },
      {
        p: 'src/hooks/useDismiss.ts',
        t: ['hook'],
        d: `<p>بيقفل أي قايمة منسدلة لما تضغط بره منها أو تدوس Escape، وبيرجّع الـ focus للزرار اللي فتحها. بيستخدمه منيو الـ Categories في الهيدر.</p>`,
        parts: [
          [null, 'المدخلات', `<p><code>ref</code>: عنصر القايمة نفسها. و<code>open</code>: مفتوحة ولا لأ. و<code>onDismiss</code>: الدالة اللي بتقفلها. و<code>triggerRef</code>: الزرار اللي فتحها (اختياري).</p>`],
          ['useEffect(', 'شغّال وهي مفتوحة بس', `<p>لو القايمة مقفولة ما بيعملش حاجة، فمفيش listeners شغّالة على الفاضي.</p>`],
          ['const onPointerDown', 'الضغط بره', `<p>لو الضغطة مش جوّه القايمة (<code>contains</code>)، بيقفلها. <code>pointerdown</code> بيشتغل مع الماوس واللمس.</p>`],
          ['const onKeyDown', 'زرار Escape', `<p>بيقفل القايمة ويرجّع الـ focus للزرار، علشان مستخدم الكيبورد ما يتوهش في الصفحة.</p>`],
          ["document.addEventListener('pointerdown'", 'التسجيل والـ cleanup', `<p>بيسجّل الاتنين على الصفحة كلها، والـ cleanup بيشيلهم لما القايمة تتقفل أو الـ component يتشال.</p>`],
        ],
      },
      {
        p: 'src/hooks/useTextClamp.ts',
        t: ['hook'],
        d: `<p>بيحسب كام حرف من النص يكفوا في عدد سطور معيّن <b>ومعاهم</b> "See More…" في آخر السطر، وده حاجة <code>line-clamp</code> في CSS ما تقدرش تعملها. بيستخدمه وصف المنتج.</p>`,
        parts: [
          [null, 'الاستيراد', `<p><code>ELLIPSIS</code> هي علامة الـ "…" اللي بتتحط مكان النص المقصوص.</p>`],
          ['export function useTextClamp', 'الفكرة', `<p>التعليق بيشرح الطريقة: فقرة مخفية بنفس العرض والخط، وبنجرّب عليها أطوال مختلفة بـ binary search لحد ما نلاقي أطول جزء يكفي. و<code>visibleLength</code> عدد الحروف اللي هتظهر، وفي الأول النص كله.</p>`],
          ['useLayoutEffect(() =>', 'تجهيز القياس', `<p><code>useLayoutEffect</code> بيشتغل بعد الرسم وقبل ما الشاشة تتحدّث، فالمستخدم ما يشوفش النص الطويل لحظة وبعدين يتقص. بيجيب الفقرة المخفية والـ span بتاع النص والـ span بتاع "See More".</p>`],
          ['const fits', 'هل النص بيكفي؟', `<p>بيقارن ارتفاع الفقرة بارتفاع السطر مضروب في عدد السطور، والـ <code>+ 1</code> هامش صغير لفروق التقريب.</p>`],
          ['const measure =', 'لو النص كله بيكفي', `<p>بيحط النص كله ويخفي "See More". لو بيكفي، يبقى مفيش قص.</p>`],
          ['let low', 'الـ binary search', `<p>بيجرّب نص الطول: لو بيكفي يبقى الإجابة أطول (<code>low = mid</code>)، ولو مش بيكفي يبقى أقصر (<code>high = mid - 1</code>). كده نص فيه 1000 حرف بيحتاج حوالي 10 قياسات بس بدل 1000.</p>`],
          ['const wordEnd', 'القص عند كلمة كاملة', `<p>بيرجع لآخر مسافة قبل الطول اللي لقاه، علشان ما يقصش في نص كلمة.</p>`],
          ['measure()', 'إعادة القياس', `<p>بيقيس أول مرة، و<code>ResizeObserver</code> بيعيد القياس لما عرض الفقرة يتغيّر، و<code>document.fonts.ready</code> بيعيد القياس لما الخطوط تخلص تحميل (لأن مقاس الحروف بيتغيّر). والـ cleanup بيوقف المراقبة.</p>`],
          ['const isTruncated', 'النتيجة', `<p>بيرجّع الـ ref اللي يتحط على الفقرة المخفية، وهل النص اتقص، والنص اللي يظهر (مقصوص ومعاه "…" أو كامل).</p>`],
        ],
      },
    ],
  },
  {
    title: 'src/pages/',
    intro: 'طبقة الصفحات: المكان الوحيد اللي بيجمّع كذا feature مع بعض.',
    files: [
      {
        p: 'src/pages/ProductPage.tsx',
        t: ['component'],
        d: `<p>الصفحة نفسها. بتجيب المنتج، وتعرض التحميل أو الخطأ أو المنتج، وتجمّع الهيدر والمنتج والترشيحات والريفيوز والفوتر.</p>`,
        parts: [
          [null, 'الاستيرادات وقاعدة الصفحات', `<p>بتستورد من كل الطبقات: الـ layout، والـ UI، والـ features (السلة، والمنتج، والترشيحات، والريفيوز). والتعليق بيشرح القاعدة: الصفحة هي المكان الوحيد اللي بيجمّع كذا feature، والـ features عمرها ما تستورد من الصفحات.</p>`],
          ['const ProductReviews = lazy', 'تحميل الريفيوز وقت الحاجة', `<p>قسم الريفيوز تحت في الصفحة، فالكود بتاعه في chunk لوحده بيتحمّل بعد الجزء الأول.</p>`],
          ['function SiteHeader', 'ربط الهيدر بالسلة والمفضلة', `<p>الهيدر ما يعرفش حاجة عن الـ features، فالـ component ده بيديله زرار السلة وعدد المفضلة كـ props. واشتراكه في المفضلة هنا (مش في الصفحة كلها) معناه إن لما المفضلة تتغيّر، الهيدر بس اللي بيترسم تاني.</p>`],
          ['function buildCrumbs', 'مسار التنقل', `<p>بيبني الـ breadcrumbs: Homepage، والتصنيف الأول لو موجود، واسم المنتج (أو "Product" لو لسه ما اتحمّلش).</p>`],
          ['function LoadedProduct', 'محتوى الصفحة بعد التحميل', `<p>بيجيب ملخص الريفيوز علشان التقييم يظهر جنب السعر. وبعدين بالترتيب: تفاصيل المنتج، وخط فاصل، والمنتجات المشابهة، والريفيوز (ومعاها مكان فاضي بارتفاع 600px لحد ما تتحمّل)، والأكثر مبيعًا.</p>`],
          ['export function ProductPage', 'جلب المنتج', `<p><code>useProduct(slug)</code> بيرجّع المنتج (<code>data</code>)، والخطأ، و<code>refetch</code> لإعادة المحاولة، و<code>isFetching</code> (فيه طلب شغّال دلوقتي).</p>`],
          ['return (', 'الجزء اللي فوق', `<p>أول حاجة لينك "Skip to content" مخفي (<code>sr-only</code>)، وبيظهر بس لما تدوس Tab، علشان مستخدم الكيبورد ينط للمحتوى على طول. وبعده الشريط الأسود، والهيدر بالتصنيفات (أو قايمة فاضية لحد ما المنتج يتحمّل)، والـ breadcrumbs.</p>`],
          ['<main id="main"', 'المحتوى: 3 حالات', `<p>الترتيب مهم: لو فيه منتج اعرضه، حتى لو حصل خطأ بعد كده في تحديث في الخلفية. ولو مفيش منتج وفيه خطأ، اعرض شاشة الخطأ. وإلا اعرض الـ skeleton. <code>void refetch()</code> معناها إننا مش مستنيين نتيجة الـ Promise.</p>`],
          ['<div className="mt-14', 'الفوتر', `<p>الفوتر بمسافة فوقه، بره <code>main</code> لأنه مش جزء من محتوى الصفحة الأساسي.</p>`],
        ],
      },
    ],
  },
  {
    title: 'src/test/',
    intro: 'ملفات مساعدة للاختبارات بس، ومش بتدخل في التطبيق.',
    files: [
      {
        p: 'src/test/setup.ts',
        t: ['test', 'config'],
        d: `<p>بيشتغل قبل كل ملفات Vitest (متسجّل في <code>vite.config.ts</code>). بيضيف أدوات مقارنة، وبينضّف بعد كل اختبار، وبيعمل نسخ بسيطة من حاجات المتصفح اللي <code>jsdom</code> ما فيهاش.</p>`,
        parts: [
          [null, 'الاستيرادات', `<p>السطر الأول بيضيف دوال مقارنة زي <code>toBeInTheDocument</code> و<code>toHaveAccessibleName</code>.</p>`],
          ['afterEach(', 'التنضيف بعد كل اختبار', `<p><code>cleanup</code> بيشيل أي حاجة اترسمت، و<code>localStorage.clear()</code> بيمسح السلة المحفوظة، علشان كل اختبار يبدأ نضيف ومايتأثرش باللي قبله.</p>`],
          ['class ObserverStub', 'نسخة وهمية من الـ Observers', `<p>كلاس فاضي فيه نفس دوال <code>ResizeObserver</code> و<code>IntersectionObserver</code> بس ما بيعملش حاجة. ده كفاية علشان الكود اللي بيستخدمهم ما يضربش.</p>`],
          ["vi.stubGlobal('ResizeObserver'", 'تركيب النسخ الوهمية', `<p><code>vi.stubGlobal</code> بيحط الكلاس الوهمي مكان الأصلي في البيئة كلها.</p>`],
          ['if (!HTMLDialogElement', 'الـ dialog', `<p><code>jsdom</code> ما فيهوش <code>showModal</code> و<code>close</code> بتوع <code>&lt;dialog&gt;</code>، فبيتعملوا بإيدنا: الفتح بيضيف attribute <code>open</code> والقفل بيشيله. ده اللي بيخلي درج السلة يشتغل في الاختبارات.</p>`],
          ['Element.prototype.scrollIntoView', 'scrollIntoView', `<p>دالة فاضية، لأن <code>jsdom</code> ما بيعملش scroll، والكود بيستدعيها لما يحصل خطأ في الاختيار.</p>`],
        ],
      },
      {
        p: 'src/test/fixtures.ts',
        t: ['test', 'data'],
        d: `<p>دوال بتجهّز بيانات منتج جاهزة للاختبارات، من رد حقيقي من الـ API.</p>`,
        parts: [
          [null, 'الاستيرادات', `<p>الـ mapper، والأنواع، وملف الـ JSON نفسه (<code>raw</code>).</p>`],
          ['export const productDto', 'الرد الخام', `<p>الـ JSON بنوع <code>ProductDto</code>. <code>as unknown as</code> بتقول لـ TypeScript تثق في النوع، لأن الـ JSON فيه حقول أكتر من النوع.</p>`],
          ['export const makeProduct', 'makeProduct', `<p>بتعمل منتج جاهز، وتقدر تغيّر أي حقول (<code>overrides</code>). <code>structuredClone</code> بتعمل نسخة جديدة كاملة، علشان أي اختبار يعدّل ما يأثرش على باقي الاختبارات.</p>`],
          ['export function makeTrackedProduct', 'منتج بمخزون', `<p>نفس المنتج بس متابعة المخزون شغّالة (الـ flags الاتنين <code>true</code>).</p>`],
          ['dto.variants =', 'توزيع المخزون', `<p>لكل variant بيحوّل خصايصه لـ object (<code>{ color, size }</code>)، والأسود/42 بيبقى خلصان (0)، والبني/38 فاضل منه 3، والباقي 20. ده اللي بيخلي اختبارات الإتاحة تقدر تختبر الشطب و"قرب يخلص".</p>`],
        ],
      },
      {
        p: 'src/test/fixtures/product.json',
        t: ['test', 'data'],
        d: `<p>رد حقيقي متسجّل من الـ API للمنتج (Achilles Pro Sneakers). بيستخدمه Vitest وPlaywright الاتنين علشان الاختبارات ما تعتمدش على السيرفر. أهم الحقول فيه:</p>
        <ul>
          <li><code>name</code> و<code>price: 190</code> و<code>sale_price: 160</code> و<code>description</code> (HTML).</li>
          <li><code>images</code> و<code>thumb</code>: روابط الصور.</li>
          <li><code>variations</code>: اللون (3 صور: Brown وBlack وBiege) والمقاس (38 و40 و42).</li>
          <li><code>variants</code>: 9 تركيبات (لون × مقاس)، ولكل واحدة سعر ومخزون.</li>
          <li><code>track_stock</code> و<code>disable_orders_for_no_stock</code>: <code>false</code>، يعني المخزون مش متابَع.</li>
          <li><code>categories</code> و<code>is_fixed_bottom_buy</code>.</li>
        </ul>`,
        nocode: 'الـ JSON في سطر واحد طويل (حوالي 11KB)، فأهم الحقول متشرحة فوق بدل ما يتقسم أجزاء.',
      },
    ],
  },
  {
    title: 'e2e/',
    intro: 'اختبارات End-to-End بتشتغل في متصفح حقيقي.',
    files: [
      {
        p: 'e2e/product-page.spec.ts',
        t: ['test'],
        d: `<p>اختبارات Playwright في Chrome حقيقي، على الديسكتوب والموبايل. الـ API بيترد عليه من ملف fixture ثابت، علشان النتيجة تفضل نفسها كل مرة.</p>`,
        parts: [
          [null, 'الاستيرادات', `<p><code>test</code> و<code>expect</code> من Playwright، وإعدادات المتجر، وملف المنتج. <code>with { type: 'json' }</code> طريقة Node لاستيراد ملفات JSON.</p>`],
          ['const wholePrice', 'تنسيق السعر', `<p>نفس تنسيق <code>formatPrice</code> بنفس الإعدادات، علشان يقارن السعر اللي ظاهر بالمتوقع.</p>`],
          ['test.beforeEach', 'قبل كل اختبار', `<p><code>page.route</code> بيمسك أي طلب لرابط المنتج ويرد عليه بالـ fixture بدل السيرفر. وبعدين يفتح الصفحة ويستنى العنوان يظهر.</p>`],
          ["test('select variation", 'السيناريو الأول: من غير مقاس', `<p>بيضغط Add To Cart من غير اختيار ويتأكد إن رسالة الخطأ ظاهرة.</p>`],
          ["await page.getByRole('radio', { name: 'Black' })", 'الاختيار والإضافة', `<p>بيختار الأسود ومقاس 40 ويضيف. الزرار بيتحوّل لعدّاد قيمته 1، وبعد + بيبقى 2.</p>`],
          ['const cartButton', 'العدّاد والإشعار', `<p><code>filter({ visible: true })</code> بيختار زرار السلة الظاهر بس (ديسكتوب أو موبايل). بيتأكد إن الاسم "Open cart, 2 items"، وإن الإشعار فيه "added to cart".</p>`],
          ['await cartButton.click()', 'الدرج', `<p>بيفتح السلة، ويتأكد من سطر الاختيارات ("Color: Black · Size: 40")، وإن الإجمالي 320، وبعد − بيبقى 160.</p>`],
          ["await page.keyboard.press('Escape')", 'القفل بـ Escape', `<p>Escape بيقفل الدرج.</p>`],
          ['await page.reload()', 'السلة بعد الـ reload', `<p>بعد ما الصفحة تتحمّل من جديد، السلة لسه فيها قطعة واحدة. ده بيثبت إن الحفظ في localStorage شغّال.</p>`],
          ["test('gallery follows", 'السيناريو التاني: الجاليري', `<p>بيختار اللون Biege ويتأكد إن الصورة الكبيرة بقت صورته. وبعدين بيعمل focus على الصورة ويدوس السهم اليمين، والصورة بتتغيّر.</p>`],
          ["test('review filters", 'السيناريو التالت: فلاتر الريفيوز', `<p>بينزل لقسم الريفيوز. <code>isMobile</code> بيقول الاختبار شغّال على أنهي جهاز.</p>`],
          ['if (isMobile)', 'الفلتر على الجهازين', `<p>على الموبايل: يفتح زرار الفلتر، ويختار 3 نجوم في الـ sheet، ويضغط "Show N reviews". وعلى الديسكتوب: يختار 3 نجوم من الـ sidebar على طول.</p>`],
          ["await expect(reviews.getByRole('article')).toHaveCount", 'النتيجة', `<p>بيفضل ريفيو واحد بس (الوحيد اللي تقييمه 3)، وعنوانه "Runs slightly small".</p>`],
        ],
      },
    ],
  },
]
