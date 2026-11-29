/**
 * Explanations for the project root, public/, docs/, dist/, test-results/, .vercel/ and
 * the folders that are not explained file by file.
 * Part format: [marker, title, explanation HTML, { max }?] — see build.mjs.
 */
export default [
  {
    title: 'product-detail-page/',
    intro: 'جذر المشروع: ملفات الإعدادات والتشغيل اللي بتحدد المشروع بيشتغل ويتبني ويتختبر إزاي.',
    files: [
      {
        p: 'package.json',
        t: ['config'],
        d: `<p>بطاقة تعريف المشروع عند npm: اسمه، والأوامر اللي بتشغّلها بـ <code>npm run</code>، والمكتبات اللي المشروع محتاجها. أي مكتبة تنزّلها بـ <code>npm install</code> بتتسجّل هنا.</p>`,
        parts: [
          [null, 'بيانات المشروع', `<p><code>name</code> اسم المشروع. و<code>private: true</code> بتمنع إنه يتنشر على npm بالغلط. و<code>"type": "module"</code> معناها إن ملفات <code>.js</code> بتستخدم <code>import/export</code> بدل <code>require</code>.</p>`],
          ['"scripts"', 'الأوامر (scripts)', `<ul>
            <li><code>dev</code>: بيشغّل سيرفر التطوير على <code>localhost:5173</code>، وأي تعديل بيظهر على طول.</li>
            <li><code>build</code>: بيفحص TypeScript الأول (<code>tsc -b</code>)، ولو مفيش أخطاء بيبني النسخة النهائية في <code>dist/</code>.</li>
            <li><code>preview</code>: بيشغّل نسخة البناء علشان تجرّبها قبل الرفع.</li>
            <li><code>lint</code> و<code>typecheck</code>: فحص الكود من غير تشغيل.</li>
            <li><code>test</code> و<code>test:watch</code>: اختبارات Vitest، والتانية بتعيد التشغيل مع كل حفظ. و<code>test:e2e</code>: اختبارات Playwright في متصفح حقيقي.</li>
          </ul>`],
          ['"dependencies"', 'مكتبات التشغيل', `<p>دي المكتبات اللي بتدخل في الكود اللي بيوصل للمتصفح: <code>react</code> و<code>react-dom</code> للواجهة، و<code>@tanstack/react-query</code> لجلب بيانات المنتج والـ cache، و<code>zustand</code> للـ state العام (السلة والمفضلة)، و<code>immer</code> علشان تعديل الـ state يبقى أسهل. علامة <code>^</code> معناها "النسخة دي أو أي تحديث صغير بعدها".</p>`],
          ['"devDependencies"', 'أدوات التطوير', `<p>أدوات بتشتغل على جهازك بس ومش بتوصل للمستخدم: <code>vite</code> للتشغيل والبناء، و<code>tailwindcss</code> للـ CSS، و<code>typescript</code>، و<code>vitest</code> و<code>jsdom</code> و<code>@testing-library/*</code> للاختبارات، و<code>@playwright/test</code> لاختبارات المتصفح، و<code>oxlint</code> لفحص الكود، و<code>@types/*</code> لأنواع TypeScript.</p>`],
        ],
      },
      {
        p: 'package-lock.json',
        t: ['config', 'generated'],
        d: `<p>npm بيعمله لوحده، وبيسجّل النسخة بالظبط لكل مكتبة ولكل مكتبة جواها، علشان أي حد يعمل <code>npm install</code> ياخد نفس النسخ بالظبط. ما تعدّلوش بإيدك، بس لازم يترفع على git مع <code>package.json</code>. الملف طويل جدًا (حوالي 117KB)، فاللي ظاهر تحت أوله بس.</p>`,
        parts: [
          [null, 'أول الملف', `<p><code>lockfileVersion</code> نسخة صيغة الملف. وتحت <code>packages</code>، المفتاح الفاضي <code>""</code> هو مشروعك نفسه، ومعاه نفس المكتبات اللي في <code>package.json</code>. بعده كل مكتبة متنزّلة فعلًا في <code>node_modules/</code>، ولكل واحدة <code>version</code> (النسخة بالظبط)، و<code>resolved</code> (اتنزّلت منين)، و<code>integrity</code> (بصمة بتتأكد إن الملف ما اتلعبش فيه).</p>`, { max: 30 }],
        ],
      },
      {
        p: 'index.html',
        t: ['entry'],
        d: `<p>أول ملف المتصفح بيفتحه. فيه المكان اللي React بيرسم جواه، والسكربت اللي بيشغّل التطبيق، وإعدادات الصفحة والخطوط. Vite بيعدّل عليه وقت الـ build وبيضيف الـ CSP وpreconnect للـ API (شوف <code>vite.config.ts</code>).</p>`,
        parts: [
          [null, 'الـ head: بيانات الصفحة', `<ul>
            <li><code>charset</code> بيخلي الحروف تظهر صح، و<code>viewport</code> بيخلي الصفحة تتظبط على الموبايل.</li>
            <li><code>icon</code> أيقونة التاب، و<code>theme-color</code> لون شريط المتصفح على الموبايل.</li>
            <li><code>description</code> و<code>title</code>: الوصف والعنوان اللي بيظهروا في جوجل وفي التاب.</li>
          </ul>`],
          ['<!-- Warm up', 'تسخين الاتصالات (preconnect)', `<p><code>preconnect</code> بيقول للمتصفح يفتح الاتصال بالسيرفرات دي من بدري (سيرفر الصور وسيرفرات الخطوط)، فلما الصفحة تطلب منهم حاجة تتحمّل أسرع. <code>crossorigin</code> مطلوبة لسيرفرات الخطوط لأن الخطوط بتتحمّل بطريقة CORS.</p>`],
          ['rel="stylesheet"', 'تحميل الخطوط', `<p>بيحمّل خط <b>Clash Grotesk</b> (الخط الأساسي للصفحة، بأوزان 400 و500 و600) و<b>Raleway</b> بوزن 700 (لعنوان "Description:"). <code>display=swap</code> معناها إن النص يظهر بخط النظام لحد ما الخط يتحمّل، بدل ما الصفحة تفضل فاضية.</p>`],
          ['<body>', 'الـ body', `<p><code>&lt;div id="root"&gt;</code> فاضي، وReact بيرسم الصفحة كلها جواه. و<code>&lt;script type="module" src="/src/main.tsx"&gt;</code> هو اللي بيشغّل التطبيق؛ Vite بيحوّل الـ TSX لـ JavaScript وقت التشغيل.</p>`],
        ],
      },
      {
        p: 'vite.config.ts',
        t: ['config'],
        d: `<p>إعدادات Vite، أداة التشغيل والبناء. بيفعّل React وTailwind، وفيه plugin مخصوص بيوقف الـ build لو متغير البيئة ناقص وبيضيف حماية CSP، وفيه كمان إعدادات Vitest.</p>`,
        parts: [
          [null, 'الاستيرادات', `<p>السطر الأول بيضيف أنواع Vitest علشان TypeScript تقبل جزء <code>test</code> اللي تحت. وبعده استيراد plugin الـ Tailwind، وplugin الـ React، ودوال Vite: <code>defineConfig</code> (بتدي autocomplete للإعدادات)، و<code>loadEnv</code> (بتقرا ملفات <code>.env</code>)، ونوع <code>Plugin</code>.</p>`],
          ['const REQUIRED_ENV', 'المتغيرات الإجبارية', `<p>قايمة متغيرات البيئة اللي التطبيق ما يشتغلش من غيرها؛ دلوقتي متغير واحد بس هو رابط الـ API. <code>as const</code> بتخلي TypeScript تعرف القيم بالظبط مش مجرد <code>string[]</code>.</p>`],
          ['const contentSecurityPolicyFor', 'الـ Content-Security-Policy', `<p>دالة بتاخد عنوان الـ API وترجّع نص الـ CSP. الـ CSP قواعد بتقول للمتصفح يحمّل كل نوع حاجة من أنهي مواقع بس: السكربتات من الموقع نفسه بس (<code>script-src 'self'</code>)، والطلبات للـ API بس (<code>connect-src</code>)، والصور من سيرفر الصور، والخطوط من مواقعها، وممنوع <code>object</code> خالص. لو حد حاول يحقن سكربت من موقع تاني، المتصفح هيرفضه.</p><p><code>'unsafe-inline'</code> في الـ styles مطلوبة لأن React بيستخدم <code>style</code> في حاجات زي مكان الزووم ولون الـ swatch.</p>`],
          ['function envAwareHtml', 'الـ plugin المخصوص: التأكد من المتغيرات', `<p><code>apply: 'build'</code> معناها إن الـ plugin ده بيشتغل وقت البناء بس، مش وقت التطوير. وفي <code>configResolved</code> بيدوّر على أي متغير إجباري فاضي، ولو لقى بيرمي خطأ برسالة واضحة فالـ build يقف، بدل ما يطلع موقع بايظ.</p>`],
          ['transformIndexHtml', 'تعديل index.html وقت البناء', `<p>بيطلّع الـ origin من رابط الـ API (زي <code>https://example.com</code>)، وبيضيف لـ <code>index.html</code> حاجتين: <code>meta</code> فيها الـ CSP في أول الـ head، و<code>link rel="preconnect"</code> للـ API. كده العنوان ما بيتكتبش في الكود، بييجي من متغيرات البيئة.</p>`],
          ['export default defineConfig', 'الإعدادات النهائية والـ plugins', `<p>الإعدادات بتاخد <code>mode</code> (development أو production). <code>loadEnv</code> بتقرا متغيرات <code>VITE_*</code> من ملفات <code>.env</code> ومن البيئة نفسها (زي Vercel). وبعدين الـ plugins الـ 3: React، وTailwind، والـ plugin المخصوص.</p>`],
          ['test: {', 'إعدادات Vitest', `<ul>
            <li><code>environment: 'jsdom'</code>: بيعمل DOM وهمي علشان الـ components تترسم في الاختبار من غير متصفح.</li>
            <li><code>setupFiles</code>: ملف بيشتغل قبل كل الاختبارات.</li>
            <li><code>include</code>: مكان ملفات الاختبار (أي ملف آخره <code>.test.ts</code> أو <code>.test.tsx</code>).</li>
            <li><code>css: false</code> بيتجاهل الـ CSS للسرعة، و<code>restoreMocks</code> بيرجّع أي mock لأصله بعد كل اختبار.</li>
          </ul>`],
        ],
      },
      {
        p: 'tsconfig.json',
        t: ['config'],
        d: `<p>ملف TypeScript الرئيسي، بس فاضي تقريبًا. وظيفته يشاور على ملفين: واحد لكود المتصفح وواحد لملفات الإعدادات اللي بتشتغل على Node، لأن كل جزء ليه بيئة وأنواع مختلفة.</p>`,
        parts: [
          [null, 'الملف كله', `<p><code>"files": []</code> معناها إن الملف ده نفسه ما بيفحصش أي حاجة. و<code>references</code> بتشاور على <code>tsconfig.app.json</code> (لـ <code>src/</code>) و<code>tsconfig.node.json</code> (لملفات الإعدادات). أمر <code>tsc -b</code> بيفحص الاتنين.</p>`],
        ],
      },
      {
        p: 'tsconfig.app.json',
        t: ['config'],
        d: `<p>إعدادات TypeScript لكود التطبيق في <code>src/</code>: بيحدد نسخة JavaScript، وطريقة قراية الـ imports، ومستوى صرامة الفحص.</p>`,
        parts: [
          [null, 'البيئة', `<ul>
            <li><code>tsBuildInfoFile</code>: ملف بيحفظ نتيجة آخر فحص علشان اللي بعده يبقى أسرع.</li>
            <li><code>target</code> و<code>lib</code>: الكود مكتوب بـ ES2023، ومتاحة فيه أنواع المتصفح (<code>DOM</code>).</li>
            <li><code>types: ["vite/client"]</code>: أنواع Vite زي <code>import.meta.env</code>.</li>
            <li><code>resolveJsonModule</code>: بيسمح باستيراد ملفات JSON (زي fixture المنتج في الاختبارات).</li>
          </ul>`],
          ['/* Bundler mode */', 'إعدادات الـ bundler', `<p><code>moduleResolution: "bundler"</code>: TypeScript بتقرا الـ imports بنفس طريقة Vite. و<code>verbatimModuleSyntax</code> بتجبرك تكتب <code>import type</code> للأنواع. و<code>noEmit</code>: TypeScript بتفحص بس وما بتطلّعش ملفات، لأن Vite هو اللي بيحوّل الكود. و<code>jsx: "react-jsx"</code>: مفيش داعي تكتب <code>import React</code> في كل ملف.</p>`],
          ['/* Linting */', 'قواعد الصرامة', `<ul>
            <li><code>strict</code>: كل الفحوصات الصارمة، زي إن <code>null</code> لازم تتعامل معاه.</li>
            <li><code>noUncheckedIndexedAccess</code>: أي <code>array[i]</code> ممكن يكون <code>undefined</code>، فلازم تتأكد قبل ما تستخدمه. علشان كده هتلاقي <code>!</code> أو <code>?.</code> في أماكن كتير في الكود.</li>
            <li><code>noUnusedLocals</code> و<code>noUnusedParameters</code>: ممنوع متغيرات مش مستخدمة.</li>
            <li><code>erasableSyntaxOnly</code>: ممنوع حاجات TypeScript اللي بتطلّع كود (زي <code>enum</code>).</li>
          </ul>`],
          ['"include"', 'الملفات اللي بيفحصها', `<p>بيفحص كل اللي جوّه <code>src/</code> بس.</p>`],
        ],
      },
      {
        p: 'tsconfig.node.json',
        t: ['config'],
        d: `<p>إعدادات TypeScript للملفات اللي بتشتغل على Node مش في المتصفح: <code>vite.config.ts</code> و<code>playwright.config.ts</code> وفولدر <code>e2e/</code>.</p>`,
        parts: [
          [null, 'البيئة', `<p>زي إعدادات التطبيق، بس <code>lib</code> من غير <code>DOM</code>، و<code>types: ["node"]</code> علشان حاجات Node زي <code>process.env</code> و<code>node:fs</code>.</p>`],
          ['/* Bundler mode */', 'نظام الـ modules', `<p><code>module: "nodenext"</code>: بيقرا الـ imports بطريقة Node نفسها، علشان الملفات دي بتشتغل على Node مباشرة.</p>`],
          ['/* Linting */', 'قواعد الفحص', `<p>نفس قواعد منع المتغيرات المش مستخدمة اللي في إعدادات التطبيق.</p>`],
          ['"include"', 'الملفات اللي بيفحصها', `<p>ملفي الإعدادات وفولدر <code>e2e/</code>.</p>`],
        ],
      },
      {
        p: 'playwright.config.ts',
        t: ['config', 'test'],
        d: `<p>إعدادات اختبارات الـ E2E، وهي اختبارات بتفتح Chrome حقيقي وتتعامل مع الصفحة زي المستخدم. بيحدد الأجهزة اللي بيختبر عليها، وبيبني المشروع ويشغّله لوحده قبل الاختبارات.</p>`,
        parts: [
          [null, 'الاستيرادات', `<p><code>existsSync</code> علشان يشوف ملف <code>.env</code> موجود ولا لأ، و<code>defineConfig</code> و<code>devices</code> (مقاسات أجهزة جاهزة) من Playwright.</p>`],
          ['if (existsSync', 'قراية ملف .env', `<p>لو <code>.env</code> موجود، <code>process.loadEnvFile</code> بتحمّل المتغيرات اللي فيه. على سيرفر CI ممكن المتغيرات تتحط كمتغيرات بيئة حقيقية من غير الملف.</p>`],
          ['const PORT', 'الـ port', `<p>Port ثابت (4173) بيشتغل عليه سيرفر الـ preview أثناء الاختبارات.</p>`],
          ['const E2E_BASE_URL', 'عنوان الاختبار', `<p>بياخد <code>E2E_BASE_URL</code> ويشيل أي <code>/</code> في آخره. لو المتغير مش موجود، بيرمي خطأ برسالة بتقولك تضيفه إزاي.</p>`],
          ['export default defineConfig', 'الإعدادات العامة', `<p><code>testDir</code>: مكان الاختبارات. و<code>fullyParallel</code>: الاختبارات بتشتغل في نفس الوقت. و<code>retries</code>: في الـ CI بيعيد الاختبار الفاشل مرتين، وعلى جهازك ما بيعيدش. و<code>reporter</code>: شكل النتيجة.</p>`],
          ['use: {', 'إعدادات كل اختبار', `<p><code>baseURL</code>: العنوان اللي <code>page.goto('/')</code> بيفتحه. و<code>trace</code>: بيسجّل تفاصيل الاختبار لو فشل واتعاد، علشان تعرف حصل إيه. و<code>channel: 'chrome'</code>: بيستخدم Chrome المتسطّب على جهازك.</p>`],
          ['projects:', 'الأجهزة', `<p>كل اختبار بيشتغل مرتين: مرة على desktop بعرض 1512px (نفس عرض الديزاين)، ومرة على موبايل Pixel 7.</p>`],
          ['webServer:', 'تشغيل السيرفر لوحده', `<p>قبل الاختبارات بيعمل <code>npm run build</code> وبعدين <code>preview</code> على الـ port، وبيستنى لحد دقيقتين. <code>reuseExistingServer</code>: لو السيرفر شغّال بالفعل على جهازك بيستخدمه بدل ما يشغّل واحد جديد.</p>`],
        ],
      },
      {
        p: '.oxlintrc.json',
        t: ['config'],
        d: `<p>إعدادات oxlint، أداة بتدوّر على أخطاء وممارسات غلط في الكود (أسرع بكتير من ESLint). بتشتغل بأمر <code>npm run lint</code>.</p>`,
        parts: [
          [null, 'الـ schema', `<p><code>$schema</code> بتدي VS Code autocomplete وشرح لكل إعداد وإنت بتكتب في الملف.</p>`],
          ['"plugins"', 'الـ plugins', `<p>بيفعّل قواعد React وTypeScript وقواعد oxc العامة.</p>`],
          ['"rules"', 'القواعد', `<p><code>rules-of-hooks</code>: خطأ لو استخدمت hook بشكل غلط، زي جوّه <code>if</code> أو loop. و<code>only-export-components</code>: تحذير لو ملف component بيصدّر حاجات تانية غير components، علشان Fast Refresh (تحديث الصفحة من غير reload) يفضل شغّال صح.</p>`],
        ],
      },
      {
        p: '.gitignore',
        t: ['config'],
        d: `<p>قايمة الفايلات والفولدرات اللي git يتجاهلها وما يرفعهاش. أهم وظيفة ليه إنه بيمنع رفع الأسرار ومتغيرات البيئة على GitHub.</p>`,
        parts: [
          [null, 'الـ logs', `<p>أي ملف log بيتعمل وقت تشغيل npm أو yarn أو pnpm.</p>`],
          ['node_modules', 'المكتبات والبناء', `<p><code>node_modules</code> (بيرجع بـ <code>npm install</code>)، و<code>dist</code> (بيرجع بـ <code>npm run build</code>)، وأي ملف آخره <code>.local</code> زي <code>.env.local</code>.</p>`],
          ['# Editor', 'ملفات المحررات', `<p>إعدادات VS Code وJetBrains وملفات نظام macOS. السطر اللي بيبدأ بـ <code>!</code> بيستثني <code>.vscode/extensions.json</code> علشان يترفع.</p>`],
          ['# Playwright', 'Playwright وVercel', `<p>نتايج الاختبارات وتقاريرها، وفولدر <code>.vercel</code>.</p>`],
          ['# Local environment', 'ملف .env', `<p>ملف <code>.env</code> اللي فيه رابط الـ API. الـ <code>/</code> في الأول معناها الملف اللي في جذر المشروع بس.</p>`],
        ],
      },
      {
        p: '.env',
        t: ['config', 'secret'],
        mask: 'env',
        d: `<p>متغيرات البيئة للتشغيل على جهازك، ومش بيترفع على git. في الـ production القيم دي بتتحط في إعدادات Vercel بدل الملف. <b>القيم مخفية في الدليل ده عمدًا.</b></p>`,
        parts: [
          [null, 'رابط الـ API', `<p><code>VITE_API_BASE_URL</code>: الرابط اللي التطبيق بيجيب منه بيانات المنتج، وهو المتغير الإجباري الوحيد. لازم يبدأ بـ <code>VITE_</code> علشان Vite يوصّله لكود المتصفح؛ أي متغير من غير البادئة دي بيفضل مخفي.</p>`],
          ['E2E_BASE_URL', 'عنوان اختبارات E2E', `<p>العنوان اللي Playwright بيفتحه (من غير الـ port). ده مش محتاج <code>VITE_</code> لأنه بيتقري في <code>playwright.config.ts</code> على Node، مش في المتصفح.</p>`],
        ],
      },
      {
        p: '.env.local',
        t: ['secret', 'generated'],
        mask: 'env',
        d: `<p>Vercel CLI عمله لوحده لما سحبت المتغيرات (<code>vercel env pull</code>). كود التطبيق ما بيستخدموش. ما تشاركوش مع حد، وهو مش بيترفع على git بسبب القاعدة <code>*.local</code>. <b>القيمة مخفية في الدليل ده.</b></p>`,
        parts: [
          [null, 'توكن Vercel', `<p>السطر الأول تعليق بيقول مين عمل الملف. و<code>VERCEL_OIDC_TOKEN</code> توكن مؤقت بيثبت هويتك عند Vercel. لو اتسرّب، حد تاني يقدر يتعامل مع مشروعك هناك.</p>`],
        ],
      },
      {
        p: 'README.md',
        t: ['docs'],
        d: `<p>التوثيق الرئيسي بالإنجليزي، وأول ملف يقراه أي حد جديد على المشروع. الأجزاء الطويلة متقصوصة تحت؛ افتح الملف علشان تقراه كامل.</p>`,
        parts: [
          [null, 'العنوان والمقدمة', `<p>اسم المشروع والتقنيات، ووصف قصير للصفحة، ولينك النسخة المنشورة على Vercel، والإشارة لدليل التنفيذ العربي.</p>`],
          ['## Quick start', 'التشغيل السريع', `<p>نسخة Node المطلوبة، وأمرين للتشغيل (<code>npm install</code> و<code>npm run dev</code>)، وجدول بكل الـ scripts.</p>`, { max: 18 }],
          ['### Environment', 'متغيرات البيئة', `<p>شرح <code>VITE_API_BASE_URL</code> و<code>E2E_BASE_URL</code>، وتتحط فين على جهازك وعلى Vercel، وتجيب قيمها إزاي.</p>`],
          ['### Deployment', 'النشر', `<p>الـ build بيطلّع موقع static في <code>dist/</code> ينفع يترفع على أي استضافة.</p>`],
          ['## Architecture', 'الـ Architecture', `<p>شجرة فولدرات <code>src/</code> وكل فولدر فيه إيه، وقاعدة الاعتماد: <code>pages ← features ← shared</code> وعمرها ما تمشي بالعكس.</p>`, { max: 16 }],
          ['### Data flow', 'مسار البيانات', `<p>رسمة بتوضح البيانات بتمشي إزاي: من الـ API، للـ mapper، لـ React Query، لاختيار الـ variant، للسلة.</p>`, { max: 16 }],
          ['### State management', 'مكان كل state', `<p>جدول بيقول كل نوع state متخزن فين وليه، وتفاصيل الـ cart store.</p>`, { max: 14 }],
          ['### API integration', 'التعامل مع الـ API', `<p>الـ endpoint، وتحويل الوصف لنص، والـ timeout، وقرارات الـ mapper، والتعامل مع الأخطاء، وإن الريفيوز والترشيحات fixtures.</p>`, { max: 12 }],
          ['## Components', 'الـ Components', `<p>جدول بأهم الـ components والـ props بتاعتها.</p>`, { max: 10 }],
          ['## Security', 'الأمان', `<p>مفيش HTML بيتحقن، والـ CSP، والتأكد من بيانات localStorage.</p>`],
          ['## Testing', 'الاختبارات', `<p>أنواع الاختبارات الأربعة: unit وcomponent وintegration وE2E.</p>`],
          ['## Requirements checklist', 'المتطلبات', `<p>كل المطلوب اتعمل، ومعاه الإضافات (المفضلة، والريفيوز، والترشيحات، والمشاركة، والكيبورد).</p>`],
        ],
      },
    ],
  },
  {
    title: 'public/',
    intro: 'أي ملف هنا بيتنسخ زي ما هو لـ dist/ وبيتوصله بمساره المباشر، من غير ما Vite يعالجه.',
    files: [
      {
        p: 'public/favicon.svg',
        t: [],
        d: `<p>أيقونة التاب في المتصفح، و<code>index.html</code> بيوصلها بـ <code>/favicon.svg</code>.</p>`,
        nocode: 'الملف رسمة SVG في سطر واحد طويل (حوالي 9.5KB من أرقام المسارات)، فمفيش كود يتشرح جزء جزء.',
      },
    ],
  },
  {
    title: 'docs/',
    intro: 'التوثيق بالعربي، والدليل ده نفسه والملفات اللي بتعمله.',
    files: [
      {
        p: 'docs/IMPLEMENTATION_GUIDE.md',
        t: ['docs'],
        d: `<p>دليل تنفيذ مفصّل بالعربي (حوالي 730 سطر)، ومفيد جدًا للمذاكرة قبل أي مناقشة على المشروع. أقسامه:</p>
        <ul>
          <li>إزاي الديزاين اتحوّل لكود، والـ design tokens والخطوط.</li>
          <li>الـ tech stack وليه اتختارت كل مكتبة، وترتيب الفولدرات وقاعدة الاعتماد.</li>
          <li>طبقة البيانات: الـ endpoint، والـ mapper، وإعدادات React Query، وحالات الواجهة.</li>
          <li>منطق اختيار الـ variant وخوارزمية الإتاحة، والـ state management والسلة.</li>
          <li>شرح كل قسم في الصفحة (من الشريط اللي فوق لحد الفوتر).</li>
          <li>الـ responsive، والـ accessibility، والأداء، والأمان، والاختبارات.</li>
          <li>الاختلافات المقصودة عن الديزاين، والحدود الحالية، وأسئلة متوقعة في النقاش، والتحقق من الـ pixel perfect.</li>
        </ul>`,
        nocode: 'ده ملف كلام مش كود، فمتشرح بأقسامه فوق بدل ما يتقسم أجزاء.',
      },
      {
        p: 'docs/IMPLEMENTATION_GUIDE.pdf',
        t: ['docs'],
        d: `<p>نفس الدليل اللي فوق بصيغة PDF، علشان يتبعت أو يتطبع بسهولة. لو عدّلت ملف الـ <code>.md</code> لازم تطلّع الـ PDF من جديد.</p>`,
        nocode: 'ملف PDF، مفيهوش كود.',
      },
      {
        p: 'docs/files-guide.html',
        t: ['docs', 'generated'],
        d: `<p>الصفحة اللي إنت فاتحها دلوقتي. بتتعمل أوتوماتيك بأمر <code>node docs/files-guide-src/build.mjs</code>، فما تعدّلش فيها بإيدك؛ عدّل ملفات <code>files-guide-src/</code> وشغّل الأمر تاني.</p>`,
        nocode: 'الصفحة دي ناتج السكربت، وشرح السكربت نفسه تحت.',
      },
      {
        p: 'docs/files-guide-src/build.mjs',
        t: ['docs'],
        d: `<p>السكربت اللي بيعمل الدليل ده. بيقرا الكود الحقيقي لكل ملف، ويلوّنه، ويقسّمه أجزاء حسب الشرح اللي في ملفات <code>data-*.mjs</code>، وبيكتب <code>docs/files-guide.html</code>. شغّله بعد أي تعديل في الكود: <code>node docs/files-guide-src/build.mjs</code>.</p>`,
        parts: [
          [null, 'الاستيرادات وملفات الشرح', `<p>دوال قراية وكتابة الملفات من Node، وبعدين ملفات الشرح الخمسة، وكل ملف بيصدّر قايمة فولدرات. <code>PROJECT</code> هو فولدر المشروع، و<code>OUT</code> مكان الصفحة النهائية.</p>`],
          ['const ORDER', 'ترتيب الفولدرات', `<p>ترتيب ظهور الفولدرات في الصفحة. لو فولدر في الترتيب ده مش موجود في ملفات الشرح، السكربت بيوقف بخطأ.</p>`],
          ['const envValues', 'إخفاء الأسرار', `<p>بيقرا قيم <code>.env</code> و<code>.env.local</code>، و<code>maskSecrets</code> بتبدّل أي ظهور ليها في الكود المعروض باسم المتغير (زي <code>&lt;VITE_API_BASE_URL origin&gt;</code>). ولملفات الـ env نفسها بتخفي أي قيمة بعد <code>=</code>. كده مفيش سر بيظهر في الصفحة.</p>`],
          ['const CONTROL', 'كلمات اللغة', `<p>قايمتين بكلمات JavaScript وTypeScript علشان تتلوّن: كلمات التحكم (<code>import</code> و<code>return</code> و<code>if</code>…) بالبنفسجي، وباقي الكلمات (<code>const</code> و<code>function</code>…) بالأزرق، زي VS Code بالظبط.</p>`],
          ['function langOf', 'نوع الملف', `<p>بيحدد طريقة التلوين من امتداد الملف: TypeScript، أو JSON، أو CSS، أو HTML، أو Markdown، أو ملفات التعليقات بـ <code>#</code>.</p>`],
          ['function tokenize', 'تقطيع الكود لكلمات', `<p>لكل لغة regex بيلقط أنواع الكلمات بالترتيب: تعليقات، ونصوص، وأرقام، وtags، وكلمات. وبعدين كل كلمة بتاخد لون: function لو بعدها <code>(</code>، وtype لو أولها حرف كبير، وهكذا.</p>`],
          ['function highlightLines', 'تحويل الكلمات لسطور ملوّنة', `<p>بيحوّل الكلمات لـ HTML ملوّن ويقسّمه سطور. لو كلمة ممتدة على كذا سطر (زي تعليق طويل)، بيقفل اللون في آخر السطر ويفتحه تاني في السطر اللي بعده.</p>`],
          ['const isCommentLine', 'تقسيم الملف لأجزاء', `<p>لكل جزء بيدوّر على أول سطر فيه نص الـ marker بعد الجزء اللي قبله. ولو الـ marker مش موجود، بيوقف بخطأ بيقول اسم الملف والـ marker. التعليق اللي فوق الكود على طول بيتضم لنفس الجزء، والسطور الفاضية في الأول والآخر بتتشال.</p>`],
          ['const TAGS', 'الـ tags وأسماء الـ IDs', `<p>أسماء الـ tags بالعربي، و<code>slug</code> بتعمل ID لكل ملف (علشان البحث واللينكات)، و<code>baseName</code> بتجيب اسم الملف من المسار.</p>`],
          ['function renderCodeWindow', 'شباك الكود', `<p>بيرسم "السكرين شوت": شباك غامق فيه 3 نقط، واسم الملف، وأرقام السطور، والكود. ولو الجزء ليه <code>max</code>، بيعرض أول السطور بس ويكتب كام سطر اتخبى.</p>`],
          ['function renderFile', 'كارت الملف', `<p>بيعمل كارت كل ملف: الاسم، والمسار، والـ tags، والشرح العام، وبعدهم الأجزاء. ولو الملف مالوش أجزاء (زي PDF)، بيعرض سبب عدم وجود كود.</p>`],
          ['const groupsHtml', 'الفولدرات والقايمة الجانبية', `<p>بيجمّع كروت كل فولدر، ويعمل القايمة الجانبية بعدد الملفات في كل فولدر.</p>`],
          ['const listed', 'التأكد إن مفيش ملف ناقص', `<p>بيلف على كل ملفات المشروع (غير <code>node_modules</code> و<code>.git</code>)، ولو لقى ملف مالوش شرح بيطبع تحذير باسمه.</p>`],
          ['const fileCount', 'كتابة الصفحة', `<p>بيقرا <code>template.html</code> ويحط مكان كل <code>{{...}}</code> المحتوى بتاعه، ويكتب الصفحة النهائية ويطبع عدد الملفات والأجزاء وحجم الصفحة.</p>`],
        ],
      },
      {
        p: 'docs/files-guide-src/template.html',
        t: ['docs'],
        d: `<p>قالب الصفحة: الـ CSS، والشريط اللي فوق بخانة البحث، والقايمة الجانبية، وكود البحث والنسخ. السكربت بيحط المحتوى مكان <code>{{GROUPS}}</code> و<code>{{TOC}}</code> و<code>{{STATS}}</code> و<code>{{LEGEND}}</code> و<code>{{INDEX}}</code>.</p>`,
        parts: [
          [null, 'الـ head وألوان الصفحة', `<p>الصفحة عربي من اليمين للشمال (<code>dir="rtl"</code>). الألوان متعرّفة كمتغيرات CSS، ومعاها نسخة للوضع الغامق (<code>prefers-color-scheme: dark</code>).</p>`, { max: 30 }],
          ['/* ---------- Top bar + search', 'شكل الشريط والبحث', `<p>الشريط ثابت فوق (<code>position: sticky</code>) وفيه خانة البحث وقايمة النتايج.</p>`, { max: 12 }],
          ['/* The "screenshot"', 'شكل شباك الكود', `<p>الشباك دايمًا غامق زي VS Code، وفيه 3 نقط ملوّنة فوق، وأرقام سطور ما بتتنسخش (<code>user-select: none</code>). وتحتهم ألوان كل نوع كلمة.</p>`, { max: 24 }],
          ['<header class="topbar">', 'الـ HTML: الشريط والقايمة والمقدمة', `<p>خانة البحث معمولة <code>combobox</code> علشان قارئ الشاشة يفهمها، وزرار فتح وقفل كل الأكواد، والقايمة الجانبية، والمقدمة.</p>`, { max: 20 }],
          ['const INDEX', 'بيانات البحث', `<p><code>INDEX</code> قايمة بكل الملفات (المسار، والاسم، والـ ID) السكربت بيحطها هنا، والكود بيربط كل ملف بالكارت بتاعه في الصفحة.</p>`],
          ['function score', 'ترتيب نتايج البحث', `<p>الاسم المطابق بالظبط بياخد أعلى درجة، وبعده الاسم اللي بيبدأ بالكلمة، وبعده اللي فيه الكلمة، وبعده المسار. ولو مفيش، بيدوّر على الحروف بالترتيب (<code>crtdrw</code> ← <code>CartDrawer</code>). وملفات <code>dist/</code> بتنزل شوية علشان الملف الأصلي يطلع الأول.</p>`],
          ['function render()', 'عرض النتايج', `<p>بيرتّب الملفات بالدرجة ويعرض أول 12، ويلوّن الجزء المطابق. ولو مفيش نتايج بيقول "مفيش فايل بالاسم ده".</p>`],
          ['function goTo', 'النزول على الملف', `<p>بيقفل القايمة، ويحط الـ ID في رابط الصفحة، ويفتح أجزاء الكود لو كانت مقفولة، وينزل على الكارت ويلوّنه ثانية.</p>`],
          ["input.addEventListener('input'", 'الكيبورد', `<p>الأسهم بتتنقل بين النتايج، وEnter بيروح للنتيجة، وEscape بيقفل القايمة. و<code>/</code> أو <code>Ctrl+K</code> من أي مكان بيوديك لخانة البحث.</p>`],
          ['/* ---------------- Open / close all', 'فتح وقفل كل الأكواد', `<p>زرار واحد بيفتح أو يقفل كل أجزاء الكود في الصفحة مرة واحدة.</p>`],
          ['/* ---------------- Copy path', 'نسخ المسار', `<p>الضغط على مسار أي ملف بينسخه، ويظهّر رسالة صغيرة تحت.</p>`],
          ['/* A shared link', 'فتح لينك ملف', `<p>لو فتحت الصفحة بلينك فيه <code>#ID</code> بتاع ملف، بتنزل عليه على طول.</p>`],
        ],
      },
      {
        p: 'docs/files-guide-src/data-root.mjs',
        t: ['docs', 'data'],
        d: `<p>شرح ملفات جذر المشروع و<code>public/</code> و<code>docs/</code> و<code>dist/</code> و<code>test-results/</code> و<code>.vercel/</code>. كل ملف فيه: <code>p</code> (المسار)، و<code>t</code> (الـ tags)، و<code>d</code> (الشرح العام)، و<code>parts</code> (الأجزاء)، وكل جزء هو <code>[marker, العنوان, الشرح]</code>.</p>`,
        nocode: 'ملفات الشرح كلام عربي جوّه قوايم JavaScript، فشكلها اتوصف بدل ما يتعرض.',
      },
      {
        p: 'docs/files-guide-src/data-core.mjs',
        t: ['docs', 'data'],
        d: `<p>شرح ملفات <code>src/</code> المباشرة، و<code>config/</code>، و<code>lib/</code>، و<code>hooks/</code>، و<code>pages/</code>، و<code>test/</code>، و<code>e2e/</code>. نفس صيغة <code>data-root.mjs</code>.</p>`,
        nocode: 'ملف شرح، نفس صيغة data-root.mjs.',
      },
      {
        p: 'docs/files-guide-src/data-components.mjs',
        t: ['docs', 'data'],
        d: `<p>شرح <code>src/components/layout/</code> و<code>src/components/ui/</code>.</p>`,
        nocode: 'ملف شرح، نفس صيغة data-root.mjs.',
      },
      {
        p: 'docs/files-guide-src/data-product.mjs',
        t: ['docs', 'data'],
        d: `<p>شرح <code>src/features/product/</code> كله.</p>`,
        nocode: 'ملف شرح، نفس صيغة data-root.mjs.',
      },
      {
        p: 'docs/files-guide-src/data-features.mjs',
        t: ['docs', 'data'],
        d: `<p>شرح السلة والريفيوز والترشيحات.</p>`,
        nocode: 'ملف شرح، نفس صيغة data-root.mjs.',
      },
    ],
  },
  {
    title: 'dist/',
    intro: 'ناتج npm run build: النسخة النهائية المضغوطة اللي بتترفع على السيرفر. بتتعمل من أول وجديد مع كل build، فما تعدّلش فيها بإيدك. الحروف العشوائية في آخر الأسماء (hash) بتتغيّر لما المحتوى يتغيّر، علشان المتصفح ما يستخدمش نسخة قديمة من الـ cache.',
    files: [
      {
        p: 'dist/index.html',
        t: ['generated'],
        d: `<p>نسخة <code>index.html</code> بعد البناء. قارنها بالأصل وهتشوف اللي Vite ضافه. (عنوان الـ API مخفي ومكانه اسم المتغير.)</p>`,
        parts: [
          [null, 'الـ CSP اللي اتضاف', `<p>السطر ده مش موجود في الأصل؛ الـ plugin اللي في <code>vite.config.ts</code> ضافه في أول الـ head. فيه كل قواعد الحماية ومعاها عنوان الـ API الحقيقي.</p>`],
          ['<meta charset', 'نفس محتوى الأصل', `<p>بيانات الصفحة والـ preconnect والخطوط زي ما هي من <code>index.html</code>.</p>`],
          ['<script type="module"', 'ملفات البناء', `<p>بدل <code>/src/main.tsx</code> بقى فيه الـ bundle المضغوط والـ CSS بأسمائهم الجديدة، و<code>preconnect</code> للـ API اللي الـ plugin ضافه.</p>`],
          ['<body>', 'الـ body', `<p><code>#root</code> الفاضي اللي React بيرسم فيه. الـ script اتنقل للـ head.</p>`],
        ],
      },
      { p: 'dist/assets/index-Cim8YuAX.js', t: ['generated'], d: `<p>الـ bundle الرئيسي: كل كود التطبيق ومعاه React والمكتبات، متجمّع ومضغوط في ملف واحد.</p>`, nocode: 'كود مضغوط في سطر واحد (حوالي 340KB)، مش معمول علشان يتقري. الكود الأصلي هو اللي في src/.' },
      { p: 'dist/assets/index-_dAOQDbR.css', t: ['generated'], d: `<p>كل الـ CSS مضغوط، بعد ما Tailwind ولّد الـ classes المستخدمة فعلًا بس.</p>`, nocode: 'CSS مضغوط في سطر واحد. الأصل في src/index.css وفي الـ classes جوّه الـ components.' },
      { p: 'dist/assets/CartDrawer-BhKwChi-.js', t: ['generated'], d: `<p>chunk منفصل لدرج السلة. بيتحمّل أول مرة تفتح فيها السلة بس (بسبب <code>lazy</code> في <code>App.tsx</code>)، فالصفحة الأولى بتتحمّل أسرع.</p>`, nocode: 'كود مضغوط. الأصل في src/features/cart/components/CartDrawer.tsx.' },
      { p: 'dist/assets/ProductReviews-CWRc_Us6.js', t: ['generated'], d: `<p>chunk منفصل لقسم الريفيوز لأنه تحت في الصفحة (بسبب <code>lazy</code> في <code>ProductPage.tsx</code>).</p>`, nocode: 'كود مضغوط. الأصل في src/features/reviews/.' },
      { p: 'dist/favicon.svg', t: ['generated'], d: `<p>نسخة من <code>public/favicon.svg</code> اتنقلت زي ما هي وقت البناء.</p>`, nocode: 'رسمة SVG في سطر واحد.' },
    ],
  },
  {
    title: 'test-results/',
    intro: 'Playwright بيكتب هنا نتايج آخر تشغيل.',
    files: [
      {
        p: 'test-results/.last-run.json',
        t: ['generated'],
        d: `<p>Playwright بيكتبه بعد كل تشغيل للـ E2E. مش بيترفع على git، وتقدر تمسحه عادي.</p>`,
        parts: [
          [null, 'الملف كله', `<p><code>status</code>: نتيجة آخر تشغيل (<code>passed</code> يعني كله نجح). و<code>failedTests</code>: قايمة الاختبارات اللي فشلت، وأمر <code>npx playwright test --last-failed</code> بيعيدها هي بس.</p>`],
        ],
      },
    ],
  },
  {
    title: '.vercel/',
    intro: 'اتعمل لما ربطت الفولدر بمشروع على Vercel. مش بيترفع على git.',
    files: [
      {
        p: '.vercel/project.json',
        t: ['config', 'generated'],
        d: `<p>فيه حاجتين بس: <code>projectId</code> (رقم المشروع على Vercel) و<code>orgId</code> (رقم حسابك أو فريقك)، علشان أوامر <code>vercel</code> تعرف تنشر على أنهي مشروع.</p>`,
        nocode: 'المحتوى أرقام تعريف حسابك على Vercel، فمش معروض هنا.',
      },
      {
        p: '.vercel/README.txt',
        t: ['generated'],
        d: `<p>ملف توضيحي من Vercel نفسها. ملهوش أي دور في الكود.</p>`,
        parts: [
          [null, 'الملف كله', `<p>بيجاوب على 3 أسئلة: الفولدر ده بيتعمل إمتى (لما تربط المشروع بـ Vercel)، و<code>project.json</code> فيه إيه، وهل يترفع على git (لأ، ولازم ما يتشاركش).</p>`],
        ],
      },
    ],
  },
  {
    title: 'فولدرات مش متشرحة فايل فايل',
    intro: 'فولدرات فيها آلاف الملفات اللي أدوات تانية بتديرها، فمتشرحة كفولدر واحد.',
    files: [
      { p: 'node_modules/', t: ['generated'], d: `<p>كل المكتبات اللي اتنزلت بـ <code>npm install</code>. ما تعدّلش فيه وما يترفعش على git. لو مسحته، <code>npm install</code> بيرجّعه تاني.</p>`, nocode: 'آلاف الملفات بتاعة المكتبات.' },
      { p: '.git/', t: ['generated'], d: `<p>تاريخ git للمشروع (الـ commits والـ branches). git بيديره لوحده، وما تعدّلش فيه بإيدك.</p>`, nocode: 'ملفات git الداخلية.' },
      {
        p: '../yarn.lock',
        t: ['generated'],
        d: `<p>ملف موجود في الفولدر اللي بره المشروع (<code>task_company/</code>). المشروع بيستخدم npm (<code>package-lock.json</code>)، فالملف ده ملهوش لازمة وتقدر تمسحه.</p>`,
        parts: [
          [null, 'الملف كله', `<p>تعليقين بس ومفيش ولا مكتبة. معناه إن حد شغّل <code>yarn</code> مرة في الفولدر ده ومفيش <code>package.json</code> هناك، فاتعمل ملف فاضي.</p>`],
        ],
      },
    ],
  },
]
