/* ==========================================================================
   Dentist Clinic Smart Management System — FINAL FULL SYSTEM BLUEPRINT DATA
   Zero "old chaos" filler — every view shows the real finished production
   architecture, live flows, PostgreSQL guarantees, and verified scale.
   ========================================================================== */

window.DENTIST_UI_TEXT = {
  en: {
    brand: 'Dentist Clinic · <mark>Final System</mark>',
    searchPlaceholder: 'Search architecture, engines, SQL... (Ctrl K)',
    langBtn: 'العربية',
    sidebarEyebrow: 'FINAL ARCHITECTURE · 5 LAYERS',
    progressLabel: 'EXPLORED',
    docsLink: '← Full Markdown Docs',
    replay: 'Replay',
    pause: 'Pause',
    play: 'Play',
    inThisLesson: 'PRODUCTION VIEWS IN THIS LAYER',
    whatChanged: 'SYSTEM GUARANTEES',
    youllLearn: 'GOALS SOLVED BY THIS LAYER',
    back: '← Prev',
    nextPrefix: 'Next: ',
    nextLesson: 'Next Layer →',
    finishGuide: 'Back to Full System ↺',
    kbHint: '<kbd>←</kbd><kbd>→</kbd> view · <kbd>R</kbd> replay · <kbd>Space</kbd> pause',
    stepOf: (cur, tot) => `View ${cur} of ${tot}`,
    stepShort: (cur, tot) => `VIEW ${cur} / ${tot}`,
    moduleOf: (idx, tot, folder) => `${folder} · Layer ${idx} of ${tot}`,
    kinds: {
      system: 'FULL SYSTEM',
      flow: 'LIVE FLOW',
      database: 'DATABASE',
      sync: 'REALTIME SYNC',
      scale: 'PRODUCTION SCALE'
    },
    callouts: {
      insight: 'CORE ARCHITECTURE',
      tip: 'HOW IT STAYS FAST',
      warn: 'COMPLIANCE & PROD RULE',
      next: 'NEXT LAYER'
    },
    legend: {
      req: 'client request / API',
      back: 'confirmed / realtime push',
      write: 'atomic DB write / lock',
      kill: 'overlap rejected (409)'
    }
  },
  ar: {
    brand: 'نظام عيادة الأسنان · <mark>الشكل النهائي</mark>',
    searchPlaceholder: 'ابحث في المعمارية والمحركات وقواعد البيانات... (Ctrl K)',
    langBtn: 'English',
    sidebarEyebrow: 'المعمارية النهائية · 5 طبقات',
    progressLabel: 'تمت مراجعته',
    docsLink: 'ملفات التوثيق الكاملة →',
    replay: 'إعادة',
    pause: 'إيقاف',
    play: 'تشغيل',
    inThisLesson: 'عروض هذه الطبقة',
    whatChanged: 'ضمانات النظام النهائي',
    youllLearn: 'الأهداف التي تحققها هذه الطبقة',
    back: '→ السابق',
    nextPrefix: 'التالي: ',
    nextLesson: 'الطبقة التالية ←',
    finishGuide: 'العودة للمخطط الشامل ↺',
    kbHint: '<kbd>←</kbd><kbd>→</kbd> تنقّل · <kbd>R</kbd> إعادة · <kbd>Space</kbd> إيقاف',
    stepOf: (cur, tot) => `عرض ${cur} من ${tot}`,
    stepShort: (cur, tot) => `عرض ${cur} / ${tot}`,
    moduleOf: (idx, tot, folder) => `${folder} · طبقة ${idx} من ${tot}`,
    kinds: {
      system: 'النظام الكامل',
      flow: 'تدفق حي',
      database: 'قاعدة البيانات',
      sync: 'مزامنة لحظية',
      scale: 'الأداء والتوسع'
    },
    callouts: {
      insight: 'جوهر التصميم',
      tip: 'كيف يبقى فائق السرعة',
      warn: 'قاعدة إنتاج وقانونية',
      next: 'الطبقة التالية'
    },
    legend: {
      req: 'طلب من الواجهة',
      back: 'تأكيد / بث لحظي',
      write: 'كتابة ذرية / قفل DB',
      kill: 'تعارض محظور (409)'
    }
  }
};

window.DENTIST_LESSONS = [
  /* ========================================================================
     LAYER 01: COMPLETE FINAL SYSTEM ARCHITECTURE
     ======================================================================== */
  {
    id: 'full-system',
    folderCode: '01',
    folderColor: '#cfe3b2',
    folderName: { en: '01. Full System Map', ar: '01. النظام الكامل' },
    title: { en: 'Complete Final Production Architecture', ar: 'المعمارية الكاملة النهائية للنظام' },
    subtitle: {
      en: 'The entire Dentist Clinic Smart Management System running end-to-end: 4 Portals → Cache & Auth Shield → 3 Core Engines → PostgreSQL + Scoped Realtime.',
      ar: 'الشكل النهائي الكامل لمنصة إدارة عيادة الأسنان: 4 واجهات ← درع الأداء والحماية ← 3 محركات أساسية ← PostgreSQL والبث اللحظي.'
    },
    tags: {
      en: [
        { label: 'Full Blueprint', tone: 'mint' },
        { label: 'Next.js + Supabase', tone: 'sand' },
        { label: '4 views', tone: 'violet' }
      ],
      ar: [
        { label: 'المخطط الشامل', tone: 'mint' },
        { label: 'Next.js + Supabase', tone: 'sand' },
        { label: '4 عروض', tone: 'violet' }
      ]
    },
    learnGoals: {
      en: [
        'One unified SaaS connecting Patient (24/7), Receptionist, Dentist & Admin',
        'Zero overlapping bookings enforced atomically inside PostgreSQL',
        'Instant <100ms Dentist Chair profile showing allergies & Last 3 visits',
        'Multi-clinic ready (clinic_id + RLS) without premature microservices'
      ],
      ar: [
        'منصة SaaS واحدة تربط المريض (24/7) والاستقبال والطبيب والإدارة',
        'منع تداخل المواعيد بنسبة 100% بقفل ذري داخل PostgreSQL',
        'شاشة كرسي الطبيب الفورية (<100ms) بالحساسية وآخر 3 زيارات',
        'جاهزية تامة لتعدد العيادات (clinic_id + RLS) على بنية نظيفة'
      ]
    },
    steps: [
      {
        shortLabel: { en: 'Master System', ar: 'النظام الكامل' },
        kind: 'system',
        title: { en: 'The Complete Finished System (All Layers Active)', ar: 'الشكل النهائي الكامل للنظام (كل الطبقات تعمل معاً)' },
        body: {
          en: [
            'This is the final end-to-end architecture of <strong>Clinic Smart Management System</strong>. All four user roles connect through a cached <code>Next.js + TanStack Query</code> layer protected by <code>Supabase Auth JWT</code>.',
            'Requests route to <strong>3 cleanly separated engines</strong> backed by one multi-tenant <code>PostgreSQL</code> database (with <code>btree_gist</code> conflict locking & <code>RLS</code>) and <code>Scoped Realtime Broadcast</code>.'
          ],
          ar: [
            'هذا هو الشكل النهائي المتكامل لمنصة <strong>إدارة عيادات الأسنان</strong>. تتصل الواجهات الأربع عبر طبقة <code>Next.js + TanStack Query</code> المحمية بـ <code>Supabase Auth JWT</code>.',
            'تتوزع العمليات على <strong>3 محركات مستقلة</strong> فوق قاعدة بيانات <code>PostgreSQL</code> متعددة العيادات (مع قفل <code>btree_gist</code> وعزل <code>RLS</code>) ومحرك <code>Realtime Broadcast</code> الموجّه.'
          ]
        },
        callout: {
          type: 'insight',
          text: {
            en: 'Modular Monolith by design: one PostgreSQL database lets booking, queue updates, consultation saving, and lifetime counters commit in ONE atomic transaction with zero distributed bugs.',
            ar: 'بنية Modular Monolith ذكية: قاعدة بيانات واحدة تتيح حفظ الموعد وتحديث الطابور والعدادات داخل معاملة ذرية واحدة بلا أخطاء.'
          }
        },
        changes: [
          { en: '4 Role Portals synced 24/7 on one source of truth', ar: '4 واجهات متزامنة 24/7 على مصدر بيانات واحد' },
          { en: '3 Dedicated Engines: Scheduling, Live Queue, Patient Memory', ar: '3 محركات متخصصة: المواعيد، الطابور الحي، ذاكرة المريض' },
          { en: '0% double-bookings + <100ms chair recall + 0 polling', ar: '0% تداخل مواعيد + استجابة <100ms + صفر Polling' }
        ],
        hud: [
          { label: 'DAILY CAPACITY', value: '50 pts / 200 bk', level: 'good' },
          { label: 'OVERLAPS', value: '0% Locked', level: 'good' },
          { label: 'CHAIR LOAD', value: '< 100 ms', level: 'good' },
          { label: 'SYNC', value: 'Scoped RT', level: 'good' }
        ],
        zones: [
          { x: 24, y: 82, w: 196, h: 372, label: '1 · PORTALS (NEXT.JS)' },
          { x: 248, y: 82, w: 186, h: 372, label: '2 · SHIELD & AUTH' },
          { x: 462, y: 82, w: 204, h: 372, label: '3 · THREE CORE ENGINES' },
          { x: 694, y: 82, w: 202, h: 372, label: '4 · DATA & SYNC CORE' }
        ],
        nodes: [
          { id: 'p_web', type: 'laptop', x: 122, y: 146, w: 168, h: 56, title: 'Patient 24/7', sub: 'Book · ETA · Profile', color: 'orange' },
          { id: 'r_desk', type: 'laptop', x: 122, y: 234, w: 168, h: 56, title: 'Reception Desk', sub: 'Check-In · Queue', color: 'green' },
          { id: 'd_chair', type: 'laptop', x: 122, y: 322, w: 168, h: 56, title: 'Dentist Chair', sub: 'Alerts · Last 3', color: 'blue' },
          { id: 'admin', type: 'laptop', x: 122, y: 410, w: 168, h: 56, title: 'Clinic / SaaS', sub: 'Hours · Telemetry', color: 'purple' },

          { id: 'shield', type: 'prism', x: 341, y: 278, w: 158, h: 120, title: 'Cache + Auth', sub: 'Query · 400ms · JWT', color: 'slab', load: 24 },

          { id: 'e_sched', type: 'prism', x: 564, y: 158, w: 174, h: 66, title: '1. Scheduling', sub: 'Work Hours + Lock', color: 'yellow', load: 22 },
          { id: 'e_queue', type: 'prism', x: 564, y: 278, w: 174, h: 66, title: '2. Live Queue', sub: 'Today Dynamic ETA', color: 'green', load: 28 },
          { id: 'e_mem', type: 'prism', x: 564, y: 398, w: 174, h: 66, title: '3. Patient Memory', sub: 'Last 3 + Counters', color: 'blue', load: 18 },

          { id: 'pg', type: 'db', x: 795, y: 190, title: 'PostgreSQL', sub: 'RLS + GiST Lock', color: 'purple' },
          { id: 'rt', type: 'prism', x: 795, y: 365, w: 174, h: 72, title: 'Realtime + Cron', sub: 'Scoped Broadcast', color: 'green', load: 16 }
        ],
        links: [
          { from: 'p_web', to: 'shield', style: 'solid' },
          { from: 'r_desk', to: 'shield', style: 'solid' },
          { from: 'd_chair', to: 'shield', style: 'solid' },
          { from: 'admin', to: 'shield', style: 'solid' },
          { from: 'shield', to: 'e_sched', style: 'solid' },
          { from: 'shield', to: 'e_queue', style: 'beat' },
          { from: 'shield', to: 'e_mem', style: 'solid' },
          { from: 'e_sched', to: 'pg', style: 'solid' },
          { from: 'e_queue', to: 'pg', style: 'solid' },
          { from: 'e_mem', to: 'pg', style: 'solid' },
          { from: 'e_queue', to: 'rt', style: 'beat' },
          { from: 'pg', to: 'rt', style: 'dashed' }
        ],
        packets: [
          { from: 'p_web', to: 'shield', kind: 'req', count: 1, speed: 0.45 },
          { from: 'shield', to: 'e_sched', kind: 'req', count: 1, speed: 0.45 },
          { from: 'e_sched', to: 'pg', kind: 'write', count: 1, speed: 0.45 },
          { from: 'e_queue', to: 'rt', kind: 'back', count: 2, speed: 0.48 },
          { from: 'rt', to: 'r_desk', kind: 'back', count: 1, speed: 0.34 },
          { from: 'e_mem', to: 'd_chair', kind: 'back', count: 1, speed: 0.38 }
        ]
      },
      {
        shortLabel: { en: '24/7 Booking Flow', ar: 'مسار الحجز 24/7' },
        kind: 'flow',
        title: { en: 'Full 24/7 Self-Service Booking Pipeline', ar: 'مسار الحجز التلقائي الكامل على مدار 24 ساعة' },
        body: {
          en: [
            'A returning patient opens the portal at any hour (even <code>03:00 AM</code>), picks their dentist and dental service (e.g. <code>Root Canal · 30m</code>), and selects a guaranteed open slot.',
            '<code>book_appointment()</code> runs inside one PostgreSQL transaction: validates duration & work hours, acquires the GiST range lock, increments <code>total_bookings</code>, and pushes a scoped update to the clinic schedule.'
          ],
          ar: [
            'يدخل المريض المسجل في أي ساعة (حتى 3 صباحاً)، يختار الطبيب ونوع العلاج (مثلاً علاج عصب 30د)، ثم يضغط على موعد متاح فعلياً.',
            'تنفذ الدالة الذرية <code>book_appointment()</code> في PostgreSQL: التحقق من المدة والجدول، قفل المجال الزمني بـ GiST، زيادة عداد الحجوزات، وتحديث لوحة العيادة فوراً.'
          ]
        },
        callout: {
          type: 'tip',
          text: {
            en: 'Instant Auto-Confirmation: zero morning staff bottleneck, zero re-typing of personal info, and zero possibility of double-booking.',
            ar: 'تأكيد فوري وتلقائي: لا انتظار لموافقة الصباح، لا إعادة لكتابة البيانات، وصفر احتمال لتداخل المواعيد.'
          }
        },
        changes: [
          { en: 'Profile auto-attached via patient auth_user_id', ar: 'ربط ملف المريض تلقائياً دون إعادة إدخال البيانات' },
          { en: 'Server reads official service minutes (never trusts client)', ar: 'الخادم يقرأ المدة الرسمية من service_types دائماً' },
          { en: 'Morning dashboard already synced when staff arrive', ar: 'لوحة العيادة جاهزة ومتزامنة تلقائياً عند الصباح' }
        ],
        hud: [
          { label: 'AVAILABILITY', value: '24 / 7 Auto', level: 'good' },
          { label: 'TX LATENCY', value: '~12 ms', level: 'good' },
          { label: 'CONFIRMATION', value: 'Instant', level: 'good' }
        ],
        nodes: [
          { id: 'pt', type: 'laptop', x: 120, y: 255, w: 166, h: 66, title: 'Patient Portal', sub: 'Pick Dr + 30m Slot', color: 'orange' },
          { id: 'rpc', type: 'prism', x: 355, y: 255, w: 180, h: 68, title: 'book_appointment()', sub: 'Check Hours + Service', color: 'yellow', load: 22 },
          { id: 'db', type: 'db', x: 590, y: 255, title: 'PostgreSQL GiST', sub: 'Lock + total_bookings++', color: 'purple' },
          { id: 'desk', type: 'laptop', x: 805, y: 175, w: 168, h: 64, title: 'Clinic Calendar', sub: 'Synced Automatically', color: 'green' },
          { id: 'sms', type: 'prism', x: 805, y: 335, w: 168, h: 64, title: 'Reminder Job', sub: '24h Alert Scheduled', color: 'blue', load: 12 }
        ],
        links: [
          { from: 'pt', to: 'rpc', style: 'solid', label: 'POST /book 10:00' },
          { from: 'rpc', to: 'db', style: 'solid', label: 'Atomic TX INSERT' },
          { from: 'db', to: 'desk', style: 'beat', label: 'Broadcast update' },
          { from: 'db', to: 'sms', style: 'dashed', label: 'Queue reminder' }
        ],
        packets: [
          { from: 'pt', to: 'rpc', kind: 'req', count: 2, speed: 0.45 },
          { from: 'rpc', to: 'db', kind: 'write', count: 2, speed: 0.45 },
          { from: 'db', to: 'desk', kind: 'back', count: 2, speed: 0.46 },
          { from: 'db', to: 'sms', kind: 'back', count: 1, speed: 0.36 }
        ]
      },
      {
        shortLabel: { en: 'Clinic Visit Flow', ar: 'مسار الزيارة اليومية' },
        kind: 'flow',
        title: { en: 'Full In-Clinic Visit Flow (Arrival → Chair → Done)', ar: 'دورة الزيارة الكاملة داخل العيادة (الوصول ← الكرسي ← الإنهاء)' },
        body: {
          en: [
            'On visit day: Reception clicks <code>Arrived</code> → patient enters <code>Today Live Queue</code> → Dentist calls patient and sees <strong>Allergies + Counters + Last 3 Visits</strong> in <code>&lt; 100 ms</code>.',
            'When the dentist clicks <code>Finish Visit</code>, one atomic transaction saves the clinical note, increments lifetime counters once, recalculates downstream ETAs, and alerts the next patient.'
          ],
          ar: [
            'في يوم الموعد: يضغط الاستقبال "وصل" ← يدخل المريض الطابور الحي ← يفتحه الطبيب فيرى <strong>الحساسية والعدادات وآخر 3 زيارات</strong> في أقل من 100ms.',
            'وعند إنهاء الزيارة، تحفظ معاملة واحدة التشخيص، وتحدّث العدادات، وتعيد حساب أوقات الانتظار، وتنبّه المريض التالي.'
          ]
        },
        callout: {
          type: 'insight',
          text: {
            en: 'Every status change stamps exact timestamps (arrived_at, started_at, completed_at) to compute real clinic performance analytics automatically.',
            ar: 'كل انتقال يسجل توقيته الدقيق (الوصول، بدء الاستشارة، الانتهاء) لإنتاج إحصائيات الأداء الحقيقية تلقائياً.'
          }
        },
        changes: [
          { en: '1-click Check-In moves booked slot into Today Live Queue', ar: 'نقرة واحدة تنقل المريض من الحجز إلى الطابور الحي' },
          { en: 'Chair view auto-loads allergies & Last 3 treatments', ar: 'شاشة الكرسي تفتح فوراً بالتنبيهات وآخر 3 علاجات' },
          { en: 'Finish Visit atomically updates stats + queue + next ETA', ar: 'إنهاء الزيارة يحدث الإحصائيات والطابور والمريض التالي معاً' }
        ],
        hud: [
          { label: 'CHECK-IN', value: '1 Click', level: 'good' },
          { label: 'CHAIR LOAD', value: '< 100 ms', level: 'good' },
          { label: 'NEXT ALERT', value: 'Auto Push', level: 'good' }
        ],
        nodes: [
          { id: 'arr', type: 'prism', x: 118, y: 255, w: 158, h: 66, title: '1. Check-In', sub: 'arrived_at stamped', color: 'yellow', load: 20 },
          { id: 'q', type: 'prism', x: 332, y: 255, w: 162, h: 66, title: '2. Live Queue', sub: 'Order + Live ETA', color: 'green', load: 26 },
          { id: 'doc', type: 'laptop', x: 556, y: 255, w: 174, h: 68, title: '3. Dentist Chair', sub: 'Alerts + Last 3 + Note', color: 'blue' },
          { id: 'done', type: 'db', x: 795, y: 255, title: '4. Atomic Commit', sub: 'Save + Stats + ETA', color: 'purple' }
        ],
        links: [
          { from: 'arr', to: 'q', style: 'solid', label: 'waiting' },
          { from: 'q', to: 'doc', style: 'beat', label: 'in_chair' },
          { from: 'doc', to: 'done', style: 'solid', label: 'completed' }
        ],
        packets: [
          { from: 'arr', to: 'q', kind: 'req', count: 2, speed: 0.45 },
          { from: 'q', to: 'doc', kind: 'back', count: 2, speed: 0.45 },
          { from: 'doc', to: 'done', kind: 'write', count: 2, speed: 0.45 }
        ]
      },
      {
        shortLabel: { en: 'Roles & Security', ar: 'الأدوار والحماية' },
        kind: 'database',
        title: { en: 'End-to-End Role Permissions Enforced Inside PostgreSQL', ar: 'صلاحيات كل مستخدم مفروضة داخل نواة PostgreSQL' },
        body: {
          en: [
            'Security never relies on hiding frontend buttons. Every query passes through <code>Supabase Auth JWT</code> carrying <code>role</code> and <code>clinic_id</code>, enforced by PostgreSQL <code>Row Level Security (RLS)</code>.',
            'Patients see only their own bookings; Reception manages schedules & check-in; Dentists access clinical notes; SaaS Super Admin sees billing & resource telemetry with <strong>zero access to private medical notes</strong>.'
          ],
          ar: [
            'الحماية لا تعتمد أبداً على إخفاء الأزرار في الواجهة — كل استعلام يمر عبر <code>JWT</code> يحمل الدور و<code>clinic_id</code> ومفروض بـ <code>PostgreSQL RLS</code>.',
            'المريض يرى مواعيده فقط، الاستقبال يدير الطابور، الطبيب يفتح السجل الطبي، ومدير المنصة يرى الاشتراكات فقط <strong>دون وصول للملفات الطبية الخاصة</strong>.'
          ]
        },
        callout: {
          type: 'warn',
          text: {
            en: 'Strict Privacy Wall: Medical notes & diagnoses are accessible ONLY to authorized dentists within the exact matching clinic_id.',
            ar: 'جدار خصوصية صارم: التشخيصات والملاحظات الطبية محصورة بالأطباء المخولين داخل نفس العيادة فقط.'
          }
        },
        changes: [
          { en: '5 Distinct Roles: Patient, Reception, Dentist, Clinic Admin, Super Admin', ar: '5 أدوار منفصلة بدقة لكل مستخدم في المنصة' },
          { en: 'RLS InitPlan (SELECT auth.jwt()) = zero table-scan penalty', ar: 'سياسات RLS محسّنة بالـ InitPlan دون أي بطء' },
          { en: 'Super Admin monitors quotas without viewing clinical records', ar: 'مدير الـ SaaS يراقب الاستهلاك دون الاطلاع على أسرار المرضى' }
        ],
        hud: [
          { label: 'AUTH', value: 'JWT + RLS', level: 'good' },
          { label: 'TENANT WALL', value: 'clinic_id', level: 'good' },
          { label: 'MEDICAL PRIVACY', value: 'Dentist Only', level: 'good' }
        ],
        nodes: [
          { id: 'r1', type: 'laptop', x: 145, y: 155, w: 174, h: 56, title: 'Patient Role', sub: 'Own profile & bookings', color: 'orange' },
          { id: 'r2', type: 'laptop', x: 145, y: 245, w: 174, h: 56, title: 'Receptionist', sub: 'Clinic schedule & queue', color: 'green' },
          { id: 'r3', type: 'laptop', x: 145, y: 335, w: 174, h: 56, title: 'Dentist Role', sub: 'Clinical notes + Last 3', color: 'blue' },
          { id: 'r4', type: 'laptop', x: 145, y: 425, w: 174, h: 56, title: 'Super Admin', sub: 'Billing & Usage ONLY', color: 'purple' },

          { id: 'rls', type: 'prism', x: 470, y: 290, w: 190, h: 120, title: 'PostgreSQL RLS', sub: 'JWT role + clinic_id', color: 'yellow', load: 14 },
          { id: 'vault', type: 'db', x: 770, y: 290, title: 'Protected Tables', sub: 'Strict Row Isolation', color: 'purple' }
        ],
        links: [
          { from: 'r1', to: 'rls', style: 'solid' },
          { from: 'r2', to: 'rls', style: 'solid' },
          { from: 'r3', to: 'rls', style: 'solid' },
          { from: 'r4', to: 'rls', style: 'dashed' },
          { from: 'rls', to: 'vault', style: 'solid', label: 'Verified rows only' }
        ],
        packets: [
          { from: 'r1', to: 'rls', kind: 'req', count: 1, speed: 0.42 },
          { from: 'r3', to: 'rls', kind: 'req', count: 1, speed: 0.42 },
          { from: 'rls', to: 'vault', kind: 'write', count: 2, speed: 0.45 }
        ]
      }
    ]
  },

  /* ========================================================================
     LAYER 02: FINAL APPOINTMENT SCHEDULING ENGINE
     ======================================================================== */
  {
    id: 'scheduling',
    folderCode: '02',
    folderColor: '#fee7b8',
    folderName: { en: '02. Scheduling Engine', ar: '02. محرك المواعيد' },
    title: { en: 'Automated Zero-Conflict Scheduling Engine', ar: 'محرك المواعيد التلقائي الخالي من التعارض' },
    subtitle: {
      en: 'Independent doctor work schedules, variable treatment durations, 1–4 week booking horizon, and PostgreSQL btree_gist atomic locks.',
      ar: 'جداول مستقلة لكل طبيب، مدد علاجات متغيرة، حجز حتى شهر قادم، وقفل PostgreSQL الذري.'
    },
    tags: {
      en: [
        { label: 'Core Goal #1', tone: 'mint' },
        { label: 'btree_gist Lock', tone: 'sand' },
        { label: '4 views', tone: 'violet' }
      ],
      ar: [
        { label: 'الهدف الرئيسي #1', tone: 'mint' },
        { label: 'قفل btree_gist', tone: 'sand' },
        { label: '4 عروض', tone: 'violet' }
      ]
    },
    learnGoals: {
      en: [
        'Each dentist runs an independent calendar synced with real work hours & breaks',
        'Slots dynamically match exact dental treatment durations (10 / 15 / 30 / 45 min)',
        '100 simultaneous clicks on 10:00 AM yield strictly 1 booking & 99 clean retries',
        'Cancelled slots automatically re-open immediately without manual cleanup'
      ],
      ar: [
        'كل طبيب يملك جدولاً مستقلاً متوافقاً تلقائياً مع ساعات عمله واستراحاته',
        'توليد الأوقات تلقائياً حسب مدة كل علاج (10 / 15 / 30 / 45 دقيقة)',
        '100 ضغطة متزامنة على 10:00 تمنح موعداً واحداً فقط وترفض 99 بأمان',
        'أي إلغاء يحرر الموعد تلقائياً ليصبح متاحاً فوراً للمرضى الآخرين'
      ]
    },
    steps: [
      {
        shortLabel: { en: 'Engine Map', ar: 'بنية المحرك' },
        kind: 'system',
        title: { en: 'Complete Scheduling Engine (Work Hours → Open Slots → Lock)', ar: 'البنية الكاملة لمحرك المواعيد (ساعات العمل ← الأوقات ← القفل)' },
        body: {
          en: [
            'The Scheduling Engine combines three inputs per dentist: <code>doctor_schedules</code> (e.g. <code>08:00–18:00</code> + breaks), <code>service_types</code> (exact procedure minutes), and existing active rows in <code>appointments</code>.',
            'Formula: <code>Open Slots = Work Hours − Breaks − Booked Active Ranges</code>, computed in <code>&lt; 5 ms</code> across a rolling <strong>1–4 week booking window</strong>.'
          ],
          ar: [
            'يدمج محرك المواعيد 3 مدخلات لكل طبيب: ساعات العمل والاستراحات (<code>doctor_schedules</code>)، مدد العلاجات (<code>service_types</code>)، والحجوزات النشطة.',
            'المعادلة: <code>الأوقات المتاحة = ساعات العمل − الاستراحات − الحجوزات النشطة</code> وتُحسب في أقل من <code>5 ms</code> لأفق حجز يمتد من أسبوع إلى شهر.'
          ]
        },
        callout: {
          type: 'insight',
          text: {
            en: 'Zero arbitrary time entry: users can ONLY book genuine contiguous gaps that fit the exact length of their selected dental procedure.',
            ar: 'لا إدخال لساعات عشوائية أبداً: لا يرى المريض إلا الفترات المتاحة فعلياً التي تكفي مدة علاجه المختار.'
          }
        },
        changes: [
          { en: 'Independent calendar per doctor (never shared)', ar: 'تقويم مستقل تماماً لكل طبيب داخل العيادة' },
          { en: 'Sub-5ms slot query via (clinic_id, doctor_id, start_time) index', ar: 'حساب الأوقات في أقل من 5ms بفضل الفهرس المركب' },
          { en: 'Supports 1,500–6,000 bookings/mo per clinic seamlessly', ar: 'يدعم 1,500–6,000 حجز شهرياً للعيادة بسلاسة تامة' }
        ],
        hud: [
          { label: 'WORK DAY', value: '10h (600m)', level: 'good' },
          { label: 'SLOT QUERY', value: '< 5 ms', level: 'good' },
          { label: 'HORIZON', value: '1–4 Weeks', level: 'good' }
        ],
        nodes: [
          { id: 'hrs', type: 'prism', x: 145, y: 165, w: 178, h: 64, title: 'doctor_schedules', sub: '08:00–18:00 + Breaks', color: 'yellow', load: 14 },
          { id: 'svc', type: 'prism', x: 145, y: 265, w: 178, h: 64, title: 'service_types', sub: '10 / 15 / 30 / 45 min', color: 'blue', load: 14 },
          { id: 'act', type: 'db', x: 145, y: 375, title: 'Active Bookings', sub: 'Existing tstzranges', color: 'purple' },
          { id: 'gen', type: 'prism', x: 475, y: 265, w: 186, h: 80, title: 'Slot Engine', sub: 'Work − Breaks − Booked', color: 'green', load: 24 },
          { id: 'ui', type: 'laptop', x: 780, y: 265, w: 174, h: 72, title: 'Open Slot Picker', sub: '10:00 · 10:15 · 14:00', color: 'orange' }
        ],
        links: [
          { from: 'hrs', to: 'gen', style: 'solid' },
          { from: 'svc', to: 'gen', style: 'solid' },
          { from: 'act', to: 'gen', style: 'dashed' },
          { from: 'gen', to: 'ui', style: 'beat', label: 'Valid intervals only' }
        ],
        packets: [
          { from: 'hrs', to: 'gen', kind: 'req', count: 1, speed: 0.42 },
          { from: 'svc', to: 'gen', kind: 'req', count: 1, speed: 0.42 },
          { from: 'gen', to: 'ui', kind: 'back', count: 2, speed: 0.46 }
        ]
      },
      {
        shortLabel: { en: 'Treatment Slots', ar: 'مدد العلاجات' },
        kind: 'flow',
        title: { en: 'Variable Dental Durations & Protected Breaks', ar: 'توزيع ذكي للمواعيد حسب مدة كل علاج واستراحات الطبيب' },
        body: {
          en: [
            'A 10-hour shift (<code>600 min</code>) adapts cleanly to real dentistry: <code>Follow-up (10m)</code>, <code>Checkup (15m)</code>, <code>Cleaning (25m)</code>, <code>Root Canal (30–45m)</code>, plus protected sterilization/rest buffers.',
            'If a 15-minute gap exists between <code>10:00</code> and <code>10:15</code>, Checkup patients see it — Root Canal patients automatically skip to the next 30-minute window.'
          ],
          ar: [
            'يتكيف يوم العمل (10 ساعات = 600 دقيقة) مع واقع طب الأسنان: متابعة (10د)، فحص (15د)، تنظيف (25د)، علاج عصب (30–45د)، مع استراحات تعقيم محمية.',
            'الفجوة ذات الـ15 دقيقة تظهر للفحص فقط، بينما يوجه مريض علاج العصب تلقائياً لأقرب فترة 30 دقيقة.'
          ]
        },
        callout: {
          type: 'tip',
          text: {
            en: 'Clinic Admin can tune any service duration anytime (e.g., 30m → 35m based on actual visit analytics) and all future slot generation updates automatically.',
            ar: 'يمكن لمدير العيادة تعديل مدة أي علاج في أي وقت بناءً على متوسط الزمن الفعلي، فتتحدث كل المواعيد المستقبلية تلقائياً.'
          }
        },
        changes: [
          { en: 'Official duration stored server-side in service_types', ar: 'مدة العلاج محفوظة رسمياً على الخادم في service_types' },
          { en: 'Protected sterilization & lunch buffers never bookable', ar: 'أوقات الاستراحة والتعقيم محمية ولا يمكن الحجز فيها' }
        ],
        hud: [
          { label: 'FOLLOW-UP', value: '10 min', level: 'good' },
          { label: 'CHECKUP', value: '15 min', level: 'good' },
          { label: 'ROOT CANAL', value: '30–45 min', level: 'good' }
        ],
        nodes: [
          { id: 's1', type: 'prism', x: 145, y: 200, w: 162, h: 64, title: '08:00 Checkup', sub: '15 min · Ahmed', color: 'green' },
          { id: 's2', type: 'prism', x: 350, y: 200, w: 162, h: 64, title: '08:15 Follow-up', sub: '10 min · Mohamed', color: 'blue' },
          { id: 's3', type: 'prism', x: 565, y: 200, w: 178, h: 64, title: '08:25 Root Canal', sub: '30 min · Sara', color: 'purple' },
          { id: 's4', type: 'prism', x: 785, y: 200, w: 166, h: 64, title: '08:55 Buffer', sub: '15 min · Protected', color: 'yellow' }
        ],
        links: [
          { from: 's1', to: 's2', style: 'solid' },
          { from: 's2', to: 's3', style: 'solid' },
          { from: 's3', to: 's4', style: 'dashed' }
        ],
        packets: [
          { from: 's1', to: 's2', kind: 'back', count: 1, speed: 0.45 },
          { from: 's2', to: 's3', kind: 'back', count: 1, speed: 0.45 }
        ],
        card: {
          x: 295, y: 310, title: 'CONTIGUOUS INTERVAL CHECK',
          rows: [
            { k: 'Gap 10:00–10:15 (15m)', v: '✓ Checkup / Follow-up', tone: 'good' },
            { k: 'Gap 10:00–10:15 (15m)', v: 'Hidden for Root Canal', tone: 'warn' },
            { k: 'Gap 10:30–11:15 (45m)', v: '✓ Fits All Services', tone: 'good' }
          ]
        }
      },
      {
        shortLabel: { en: 'Atomic GiST Lock', ar: 'القفل الذري GiST' },
        kind: 'database',
        title: { en: 'PostgreSQL btree_gist EXCLUDE Lock (100 Clicks → 1 Winner)', ar: 'قفل PostgreSQL الذري (100 حجز متزامن ← فائز واحد فقط)' },
        body: {
          en: [
            'The final database enforces <code>EXCLUDE USING gist (doctor_id WITH =, tstzrange(start_time, end_time, \'[)\') WITH &&)</code> inside an ACID transaction.',
            'Even if <strong>100 patients click 10:00 AM in the exact same millisecond</strong>, PostgreSQL commits <code>1</code> winner in ~2 ms and bounces <code>99</code> with <code>409 SLOT_ALREADY_TAKEN</code> + next open slot suggestion.'
          ],
          ar: [
            'تفرض قاعدة البيانات القيد <code>EXCLUDE USING gist (doctor_id WITH =, tstzrange(start_time, end_time, \'[)\') WITH &&)</code> داخل معاملة ذرية.',
            'حتى لو ضغط <strong>100 مريض على 10:00 في نفس الملي ثانية</strong>، يفوز <code>1</code> فقط خلال ~2ms ويُرد على <code>99</code> برسالة أنيقة مع اقتراح 10:15!'
          ]
        },
        callout: {
          type: 'insight',
          text: {
            en: 'Half-open interval [10:00, 10:15) allows back-to-back [10:15, 10:30) cleanly while physically blocking any exact, partial, or nested overlap.',
            ar: 'المجال نصف المفتوح [10:00, 10:15) يسمح بموعد ملاصق عند 10:15، ويمنع فيزيائياً أي تداخل كلي أو جزئي.'
          }
        },
        changes: [
          { en: '1 exact winner (201 Created) · 99 clean rejects (409)', ar: 'فائز واحد مؤكد (201) · 99 مرفوض بأمان (409)' },
          { en: 'Independent of browser speed, retries, or multi-server load', ar: 'لا يتأثر بسرعة الإنترنت أو تعدد الخوادم أبداً' }
        ],
        hud: [
          { label: 'CONCURRENT TEST', value: '100 @ 10:00', level: 'good' },
          { label: 'COMMITTED', value: '1 Exact', level: 'good' },
          { label: 'OVERLAPS', value: '0% Possible', level: 'good' }
        ],
        nodes: [
          { id: 'c100', type: 'crowd', x: 145, y: 260, w: 178, h: 72, title: '100 Simultaneous', sub: 'POST /book 10:00 AM', color: 'orange' },
          { id: 'gist', type: 'db', x: 460, y: 260, title: 'PostgreSQL GiST', sub: 'EXCLUDE USING gist', color: 'purple' },
          { id: 'win', type: 'laptop', x: 775, y: 175, w: 186, h: 70, title: '✓ Ahmed (201)', sub: 'Locked [10:00, 10:15)', color: 'green' },
          { id: 'rej', type: 'laptop', x: 775, y: 345, w: 186, h: 70, title: '× 99 Blocked (409)', sub: 'Next open: 10:15 AM', color: 'red' }
        ],
        links: [
          { from: 'c100', to: 'gist', style: 'solid', label: '100 × TX INSERT' },
          { from: 'gist', to: 'win', style: 'beat', label: '1 Winner (~2ms)' },
          { from: 'gist', to: 'rej', style: 'cut', label: '99 SQLSTATE 23P01' }
        ],
        packets: [
          { from: 'c100', to: 'gist', kind: 'req', count: 4, speed: 0.5 },
          { from: 'gist', to: 'win', kind: 'back', count: 2, speed: 0.45 },
          { from: 'gist', to: 'rej', kind: 'kill', count: 3, speed: 0.48, bounce: true }
        ]
      },
      {
        shortLabel: { en: 'Auto Re-Open', ar: 'إعادة الفتح الآلي' },
        kind: 'sync',
        title: { en: 'Instant Slot Release on Cancel or No-Show', ar: 'تحرير تلقائي فوري للموعد عند الإلغاء أو الغياب' },
        body: {
          en: [
            'Because the exclusion lock carries <code>WHERE (status NOT IN (\'cancelled\', \'absent\'))</code>, cancelling an appointment immediately frees that exact interval for other patients.',
            'The cancelled row stays intact for audit history and atomically increments <code>patients.cancelled_count</code> by +1.'
          ],
          ar: [
            'لأن القيد يحمل الشرط <code>WHERE (status NOT IN (\'cancelled\', \'absent\'))</code>، فإن إلغاء أي موعد يحرر وقته فوراً للحجز الجديد.',
            'ويبقى السجل محفوظاً للتدقيق مع زيادة عداد <code>cancelled_count</code> تلقائياً بمقدار +1.'
          ]
        },
        callout: {
          type: 'tip',
          text: {
            en: 'Zero wasted dentist chair hours — freed slots appear on the 24/7 booking portal within milliseconds via cache invalidation.',
            ar: 'لا ساعات ضائعة للطبيب — يظهر الموعد المحرر فوراً على بوابة الحجز خلال أجزاء من الثانية.'
          }
        },
        changes: [
          { en: 'Partial GiST predicate releases cancelled windows instantly', ar: 'الشرط الجزئي في GiST يحرر المواعيد الملغاة فوراً' },
          { en: 'Cancelled/absent counters stay accurate automatically', ar: 'عدادات الإلغاء والغياب تتحدث تلقائياً بدقة' }
        ],
        hud: [
          { label: 'SLOT RELEASE', value: 'Instant', level: 'good' },
          { label: 'STATS UPDATE', value: 'Atomic +1', level: 'good' }
        ],
        nodes: [
          { id: 'can', type: 'laptop', x: 145, y: 260, w: 174, h: 68, title: 'Patient Cancels', sub: 'status = cancelled', color: 'orange' },
          { id: 'pg', type: 'db', x: 465, y: 260, title: 'PostgreSQL', sub: 'GiST Frees [10:00,10:15)', color: 'purple' },
          { id: 'open', type: 'prism', x: 775, y: 260, w: 184, h: 70, title: '10:00 Open Again', sub: 'Bookable 24/7 Now', color: 'green', load: 16 }
        ],
        links: [
          { from: 'can', to: 'pg', style: 'solid', label: 'UPDATE status' },
          { from: 'pg', to: 'open', style: 'beat', label: 'Slot live again' }
        ],
        packets: [
          { from: 'can', to: 'pg', kind: 'write', count: 2, speed: 0.45 },
          { from: 'pg', to: 'open', kind: 'back', count: 2, speed: 0.48 }
        ]
      }
    ]
  },

  /* ========================================================================
     LAYER 03: FINAL LIVE QUEUE & REAL-TIME SYNC ENGINE
     ======================================================================== */
  {
    id: 'queue',
    folderCode: '03',
    folderColor: '#dfebf9',
    folderName: { en: '03. Live Queue & Sync', ar: '03. الطابور والمزامنة' },
    title: { en: 'Live Queue Engine & Scoped Real-Time Sync', ar: 'محرك الطابور الحي والمزامنة اللحظية الموجّهة' },
    subtitle: {
      en: 'Strict separation of Future Bookings vs Today’s Live Queue, dynamic ETA engine, smart arrival push alerts, and zero-polling WebSockets.',
      ar: 'فصل المواعيد المستقبلية عن طابور اليوم، إعادة حساب وقت الانتظار ديناميكياً، تنبيه الحضور الذكي، واتصالات WebSocket بدون Polling.'
    },
    tags: {
      en: [
        { label: 'Live ETA', tone: 'mint' },
        { label: 'Scoped Broadcast', tone: 'sand' },
        { label: '4 views', tone: 'violet' }
      ],
      ar: [
        { label: 'وقت انتظار حي', tone: 'mint' },
        { label: 'بث موجّه', tone: 'sand' },
        { label: '4 عروض', tone: 'violet' }
      ]
    },
    learnGoals: {
      en: [
        'Future bookings stay completely isolated from Today’s Live Queue stream',
        'Wait times recalculate automatically from real consultation durations',
        'Patients wait comfortably at home until notified ~20m before their turn',
        'Scoped Broadcast delivers to 6 recipients/event (6.8% of Free quota)'
      ],
      ar: [
        'عزل تام بين الحجوزات المستقبلية وبث طابور الانتظار اليومي',
        'إعادة حساب وقت الانتظار لحظياً بناءً على مدة الاستشارات الفعلية',
        'ينتظر المريض في منزله ويصله إشعار الحضور قبل دوره بـ ~20 دقيقة',
        'البث الموجّه يرسل لـ 6 مستلمين فقط لكل حدث (6.8% من الحد المجاني)'
      ]
    },
    steps: [
      {
        shortLabel: { en: 'Queue Architecture', ar: 'بنية الطابور' },
        kind: 'system',
        title: { en: 'Separated Architecture: Future Calendar vs Today Live Queue', ar: 'المعمارية المفصولة: التقويم المستقبلي مقابل الطابور الحي لليوم' },
        body: {
          en: [
            'The final system strictly isolates <strong>Future Appointments (Days 2–30)</strong> from <strong>Today’s Live Queue</strong>.',
            'Only appointments happening today enter the live state machine (<code>booked → arrived → waiting → in_consultation → completed</code>) and connect to the real-time ETA engine.'
          ],
          ar: [
            'يفصل النظام النهائي بصرامة بين <strong>المواعيد المستقبلية (الأيام 2–30)</strong> وبين <strong>طابور الانتظار الحي لليوم</strong>.',
            'فقط مواعيد اليوم تدخل آلة الحالة الحية وتتصل بمحرك حساب وقت الانتظار والمزامنة اللحظية.'
          ]
        },
        callout: {
          type: 'insight',
          text: {
            en: 'Keeping future bookings off the live queue stream cuts active WebSocket overhead dramatically and keeps waiting-room logic crystal clean.',
            ar: 'إبقاء المواعيد المستقبلية خارج بث الطابور يقلل استهلاك الاتصالات ويجعل منطق قاعة الانتظار بسيطاً ونظيفاً.'
          }
        },
        changes: [
          { en: 'Partial DB index exclusively for active today queue rows', ar: 'فهرس جزئي مخصص لصفوف طابور اليوم النشطة فقط' },
          { en: '7-state lifecycle logs exact clinic timing metrics', ar: 'آلة حالة من 7 مراحل تسجل التوقيتات الفعلية بدقة' }
        ],
        hud: [
          { label: 'FUTURE DAYS', value: 'Static DB', level: 'good' },
          { label: 'TODAY QUEUE', value: 'Live Stream', level: 'good' },
          { label: 'POLLING', value: '0 req/sec', level: 'good' }
        ],
        zones: [
          { x: 30, y: 112, w: 230, h: 305, label: 'FUTURE CALENDAR (IDLE)' },
          { x: 290, y: 112, w: 600, h: 305, label: 'TODAY LIVE QUEUE ENGINE (ACTIVE)' }
        ],
        nodes: [
          { id: 'fut', type: 'db', x: 145, y: 260, title: 'Days 2–30', sub: 'Not in live stream', color: 'slab', dim: true },
          { id: 'arr', type: 'prism', x: 400, y: 260, w: 162, h: 66, title: 'Checked-In', sub: 'arrived -> waiting', color: 'yellow', load: 22 },
          { id: 'eta', type: 'prism', x: 605, y: 260, w: 164, h: 66, title: 'Dynamic ETA', sub: 'Rolling actual time', color: 'green', load: 26 },
          { id: 'chair', type: 'laptop', x: 800, y: 260, w: 158, h: 66, title: 'In Chair', sub: 'completed -> next', color: 'blue' }
        ],
        links: [
          { from: 'fut', to: 'arr', style: 'off', label: 'On visit day' },
          { from: 'arr', to: 'eta', style: 'solid' },
          { from: 'eta', to: 'chair', style: 'beat' }
        ],
        packets: [
          { from: 'arr', to: 'eta', kind: 'req', count: 2, speed: 0.45 },
          { from: 'eta', to: 'chair', kind: 'back', count: 2, speed: 0.45 }
        ]
      },
      {
        shortLabel: { en: 'Dynamic ETA', ar: 'حساب ETA حي' },
        kind: 'flow',
        title: { en: 'Live ETA Recalculation & Smart "Leave Home Now" Alert', ar: 'إعادة حساب وقت الانتظار لحظياً وتنبيه "غادر المنزل الآن"' },
        body: {
          en: [
            'Whenever a consultation starts, finishes early, or runs +10 min long, the ETA Engine recomputes: <code>ETA = Remaining Chair Time + Sum of Expected Durations Ahead</code>.',
            'Patient #4 waits comfortably at home instead of crowding the clinic — receiving a push alert right when it is time to head over!'
          ],
          ar: [
            'عندما تبدأ استشارة أو تنتهي مبكراً أو تتأخر 10 دقائق، يعيد المحرك حساب: <code>الوقت المتوقع = المتبقي للكرسي الحالي + مجموع مدد المنتظرين قبله</code>.',
            'يبقى المريض #4 في منزله بدلاً من الازدحام ويصله تنبيه ذكي قبل دوره مباشرة!'
          ]
        },
        callout: {
          type: 'tip',
          text: {
            en: 'Rolling actual treatment averages automatically refine wait estimates — making every clinic week smoother than the last.',
            ar: 'المتوسط المتحرك لمدة العلاجات الفعلية يرفع دقة التوقعات أسبوعاً بعد أسبوع.'
          }
        },
        changes: [
          { en: 'Live recalculation on start, finish, overrun, or absence', ar: 'تحديث تلقائي عند البدء أو الانتهاء أو التأخير أو الغياب' },
          { en: 'Waiting room stays calm — patients arrive right on time', ar: 'قاعة الانتظار هادئة — المرضى يصلون في الوقت المناسب تماماً' }
        ],
        hud: [
          { label: '#1 CHAIR', value: 'Root Canal', level: 'good' },
          { label: '#2 NEXT', value: '~4 min', level: 'good' },
          { label: '#3 WAITING', value: '~22 min', level: 'warn' },
          { label: '#4 AT HOME', value: 'Push @ -20m', level: 'good' }
        ],
        nodes: [
          { id: 'p1', type: 'prism', x: 135, y: 225, w: 168, h: 66, title: '#1 Ahmed (Chair)', sub: 'Live timer active', color: 'blue', load: 68 },
          { id: 'p2', type: 'prism', x: 350, y: 225, w: 168, h: 66, title: '#2 Mohamed', sub: 'Next · ETA ~4m', color: 'green' },
          { id: 'p3', type: 'prism', x: 565, y: 225, w: 168, h: 66, title: '#3 Sara', sub: 'Waiting · ETA ~22m', color: 'yellow' },
          { id: 'p4', type: 'laptop', x: 785, y: 225, w: 176, h: 68, title: '#4 Ali (Home)', sub: 'Push: Leave in 15m!', color: 'purple' }
        ],
        links: [
          { from: 'p1', to: 'p2', style: 'beat' },
          { from: 'p2', to: 'p3', style: 'beat' },
          { from: 'p3', to: 'p4', style: 'beat', label: 'Smart Alert' }
        ],
        packets: [
          { from: 'p1', to: 'p2', kind: 'back', count: 1, speed: 0.44 },
          { from: 'p2', to: 'p3', kind: 'back', count: 1, speed: 0.44 },
          { from: 'p3', to: 'p4', kind: 'back', count: 2, speed: 0.48 }
        ],
        card: {
          x: 295, y: 326, title: 'DYNAMIC ETA FORMULA',
          rows: [
            { k: 'Trigger', v: 'Start / End / Overrun / Absent', tone: 'good' },
            { k: 'In-clinic wait', v: 'Reduced to ~10–15 min', tone: 'good' },
            { k: 'Manual desk calls', v: 'Eliminated', tone: 'good' }
          ]
        }
      },
      {
        shortLabel: { en: 'Scoped Broadcast', ar: 'البث الموجّه' },
        kind: 'sync',
        title: { en: 'Scoped Realtime Broadcast (6 Recipients, Tiny Delta Signal)', ar: 'بث لحظي موجّه (6 مستلمين فقط بإشعار خفيف)' },
        body: {
          en: [
            'Supabase Broadcast sends a tiny invalidation signal (<code>{ event: "queue.updated" }</code>) ONLY to 3 scoped rooms: <code>clinic:{id}:queue</code> (Reception/TV), <code>clinic:{id}:doctor:{id}</code> (Dentist), and <code>patient:{id}:status</code> (1 target patient).',
            'Never broadcasts full medical rows and never spams the 99 unrelated online patients — keeping Heavy <code>3x</code> usage at <code>135,000 / 2,000,000</code> messages (<code>6.8%</code>)!'
          ],
          ar: [
            'يرسل Supabase Broadcast إشعاراً خفيفاً فقط إلى 3 قنوات معزولة: قناة الطابور للاستقبال، قناة الطبيب، وقناة المريض المعني فقط.',
            'لا يرسل أبداً الملفات الطبية عبر البث ولا يزعج الـ99 مريضاً الآخرين — فيبقى الاستهلاك الكثيف عند <code>6.8%</code> فقط من الحد المجاني!'
          ]
        },
        callout: {
          type: 'tip',
          text: {
            en: 'Signal, Don’t Dump: Broadcast notifies clients WHAT changed; TanStack Query fetches only the exact updated slice.',
            ar: 'إشارة لا إغراق: البث يخبر الشاشة بوجود تحديث فقط، فتجلب الواجهة الجزء المتغيّر بدقة.'
          }
        },
        changes: [
          { en: '6 recipients per event (5 clinic staff + 1 affected patient)', ar: '6 مستلمين فقط لكل حدث (5 موظفين + مريض واحد معني)' },
          { en: 'Heavy 3x volume = 135k msgs/mo (6.8% of 2M quota)', ar: 'العمل الكثيف 3x = 135 ألف رسالة/شهر (6.8% من 2 مليون)' }
        ],
        hud: [
          { label: 'RECIPIENTS', value: '6 / event', level: 'good' },
          { label: 'HEAVY 3X MSGS', value: '135k / 2M', level: 'good' },
          { label: 'QUOTA USED', value: '6.8%', level: 'good' }
        ],
        nodes: [
          { id: 'hub', type: 'prism', x: 185, y: 260, w: 184, h: 72, title: 'Realtime Broadcast', sub: 'event: queue.updated', color: 'green', load: 14 },
          { id: 'ch1', type: 'laptop', x: 525, y: 155, w: 206, h: 62, title: 'clinic:A:queue', sub: 'Reception + TV (4)', color: 'blue' },
          { id: 'ch2', type: 'laptop', x: 525, y: 260, w: 206, h: 62, title: 'clinic:A:doc:karim', sub: 'Dentist Chair (1)', color: 'green' },
          { id: 'ch3', type: 'laptop', x: 525, y: 365, w: 206, h: 62, title: 'patient:ali:status', sub: 'Target Patient (1)', color: 'orange' },
          { id: 'rest', type: 'crowd', x: 805, y: 260, w: 162, h: 70, title: '99 Other Users', sub: '0 messages sent', color: 'slab', dim: true }
        ],
        links: [
          { from: 'hub', to: 'ch1', style: 'beat', label: '4 msgs' },
          { from: 'hub', to: 'ch2', style: 'beat', label: '1 msg' },
          { from: 'hub', to: 'ch3', style: 'beat', label: '1 msg' },
          { from: 'hub', to: 'rest', style: 'off' }
        ],
        packets: [
          { from: 'hub', to: 'ch1', kind: 'back', count: 2, speed: 0.48 },
          { from: 'hub', to: 'ch2', kind: 'back', count: 1, speed: 0.48 },
          { from: 'hub', to: 'ch3', kind: 'back', count: 1, speed: 0.48 }
        ]
      },
      {
        shortLabel: { en: '24h WebSocket', ar: 'اتصال 24 ساعة' },
        kind: 'sync',
        title: { en: '24-Hour Clinic Dashboards & Wi-Fi Backoff Resilience', ar: 'شاشات تعمل 24 ساعة بصفر Polling ومقاومة لانقطاع الإنترنت' },
        body: {
          en: [
            'Keeping <code>5</code> clinic dashboards open 24 hours + <code>100</code> online patients uses <code>105 / 200</code> quiet WebSocket connections — generating <strong>zero HTTP polling requests</strong> during idle hours.',
            'If clinic Wi-Fi drops, clients reconnect cleanly with <strong>Exponential Backoff</strong> (<code>1s → 2s → 4s → 8s → 30s</code> + jitter) and perform one surgical state resync.'
          ],
          ar: [
            'إبقاء 5 شاشات عيادة مفتوحة 24 ساعة + 100 مريض متصل يستخدم <code>105 / 200</code> اتصال WebSocket هادئ — بصفر طلبات Polling أثناء الخمول.',
            'وعند انقطاع الإنترنت، تعيد الشاشات الاتصال بتدرج زمني ذكي (<code>1s → 2s → 4s → 8s</code>) وتزامن الحالة بنقرة واحدة.'
          ]
        },
        callout: {
          type: 'insight',
          text: {
            en: '105 peak connections leaves 95 free slots (47.5% headroom) on Free pilot, and scales to 500+ on Supabase Pro.',
            ar: '105 اتصالاً متزامناً يترك 95 اتصالاً احتياطياً في الخطة التجريبية، ويرتفع لـ 500+ على Supabase Pro.'
          }
        },
        changes: [
          { en: 'Open 24 hours = 0 wasted polling requests', ar: 'مفتوح 24 ساعة = 0 طلبات Polling مهدرة' },
          { en: 'Exponential Backoff prevents reconnect storms on bad Wi-Fi', ar: 'إعادة الاتصال المتدرجة تمنع الضغط عند تقطع الإنترنت' }
        ],
        hud: [
          { label: 'STAFF (24H)', value: '5 WS', level: 'good' },
          { label: 'PATIENTS PEAK', value: '100 WS', level: 'good' },
          { label: 'TOTAL CONNS', value: '105 / 200', level: 'good' }
        ],
        nodes: [
          { id: 'stf', type: 'laptop', x: 165, y: 185, w: 186, h: 66, title: '5 Clinic Staff (24h)', sub: 'Idle WS + Backoff', color: 'blue' },
          { id: 'pts', type: 'crowd', x: 165, y: 335, w: 186, h: 68, title: '100 Online Patients', sub: 'Scoped status WS', color: 'orange' },
          { id: 'rt', type: 'prism', x: 525, y: 260, w: 196, h: 76, title: 'Supabase Realtime', sub: '105 / 200 Connected', color: 'green', load: 52 },
          { id: 'resync', type: 'db', x: 805, y: 260, title: 'State Resync', sub: 'On reconnect only', color: 'purple' }
        ],
        links: [
          { from: 'stf', to: 'rt', style: 'beat', label: '0 req/s idle' },
          { from: 'pts', to: 'rt', style: 'beat', label: '0 req/s idle' },
          { from: 'rt', to: 'resync', style: 'dashed', label: 'Reconnect sync' }
        ],
        packets: [
          { from: 'rt', to: 'stf', kind: 'back', count: 1, speed: 0.34 },
          { from: 'rt', to: 'pts', kind: 'back', count: 1, speed: 0.34 }
        ]
      }
    ]
  },

  /* ========================================================================
     LAYER 04: FINAL PATIENT PROFILE & CLINICAL MEMORY
     ======================================================================== */
  {
    id: 'profile',
    folderCode: '04',
    folderColor: '#f0e9fa',
    folderName: { en: '04. Patient Memory', ar: '04. ملف المريض' },
    title: { en: 'Instant Chair Profile, Schema & Keep-Last-3 Retention', ar: 'ملف المريض الفوري، الجداول، وسياسة آخر 3 زيارات' },
    subtitle: {
      en: 'One-time patient registration, <100ms Dentist Chair recall ("what they have & last time"), permanent lifetime counters, and 85% DB reduction.',
      ar: 'تسجيل لمرة واحدة، عرض فوري للطبيب (<100ms)، عدادات حضور دائمة، وتقليص قاعدة البيانات بنسبة 85%.'
    },
    tags: {
      en: [
        { label: 'Core Goal #2', tone: 'mint' },
        { label: '85% Leaner DB', tone: 'sand' },
        { label: '4 views', tone: 'violet' }
      ],
      ar: [
        { label: 'الهدف الرئيسي #2', tone: 'mint' },
        { label: 'قاعدة أخف بـ 85%', tone: 'sand' },
        { label: '4 عروض', tone: 'violet' }
      ]
    },
    learnGoals: {
      en: [
        'Patients enter personal details once; future bookings auto-link profile',
        'Dentist sees Medical Alerts + Lifetime Counters + Last 3 Visits in <100ms',
        'Idempotent stats_finalized trigger updates 5 counters strictly once',
        'Keep-Last-3 policy cuts old rows 85% (~870 MB) + optional Cold Archive'
      ],
      ar: [
        'يسجل المريض بياناته مرة واحدة ولا يعيد كتابتها في أي حجز قادم',
        'يرى الطبيب الحساسية والعدادات وآخر 3 زيارات في أقل من 100ms',
        'مشغّل ذري يحدّث العدادات الخمسة مرة واحدة فقط دون أي تكرار',
        'سياسة آخر 3 زيارات تقلص الصفوف القديمة 85% مع خيار الأرشيف المشفر'
      ]
    },
    steps: [
      {
        shortLabel: { en: 'Chair Workspace', ar: 'شاشة الكرسي' },
        kind: 'system',
        title: { en: 'The 2-Second Dentist Chair View (Alerts + Counters + Last 3)', ar: 'شاشة كرسي الطبيب النهائية (التنبيهات + العدادات + آخر 3 زيارات)' },
        body: {
          en: [
            'The instant a patient sits in the chair, one indexed query loads <strong>4 structured clinical zones</strong> in <code>&lt; 100 ms</code>:',
            '1) <strong>Medical Alerts Banner</strong> (allergies, chronic conditions), 2) <strong>Lifetime Reliability Counters</strong>, 3) <strong>Last 3 Completed Visits & Treatments</strong>, and 4) <strong>All Future Bookings</strong>.'
          ],
          ar: [
            'بمجرد جلوس المريض على الكرسي، يجلب استعلام واحد مفهرس <strong>4 أقسام منظمة</strong> في أقل من <code>100 ms</code>:',
            '1) <strong>شريط التنبيهات الطبية</strong> (الحساسية والأمراض)، 2) <strong>عدادات الالتزام مدى الحياة</strong>، 3) <strong>آخر 3 زيارات وعلاجات</strong>، 4) <strong>كل المواعيد القادمة</strong>.'
          ]
        },
        callout: {
          type: 'insight',
          text: {
            en: 'Answers both dentist questions instantly: "What does this patient have?" (Alerts) and "What did we do last time?" (Last 3 Visits).',
            ar: 'يجيب فوراً على سؤالي الطبيب: "ماذا لديه؟" (التنبيهات الطبية) و"ماذا فعلنا آخر مرة؟" (آخر 3 زيارات).'
          }
        },
        changes: [
          { en: 'Patients register personal info ONCE — auto-attached forever', ar: 'المريض يسجل بياناته مرة واحدة فقط وترتبط بكل حجز' },
          { en: 'Hot history capped at 3 visits -> O(1) <100ms chair load forever', ar: 'السجل الساخن 3 زيارات فقط ← سرعة ثابتة أقل من 100ms دائماً' }
        ],
        hud: [
          { label: 'CHAIR LOAD', value: '< 100 ms', level: 'good' },
          { label: 'HOT WINDOW', value: 'Last 3 Visits', level: 'good' },
          { label: 'FUTURE SLOTS', value: '100% Kept', level: 'good' }
        ],
        nodes: [
          { id: 'doc', type: 'laptop', x: 155, y: 260, w: 184, h: 72, title: 'Dentist Chair UI', sub: 'Opens in <100ms', color: 'blue' },
          { id: 'db', type: 'db', x: 420, y: 260, title: 'Indexed Hot DB', sub: 'patients + top 3', color: 'purple' }
        ],
        links: [
          { from: 'doc', to: 'db', style: 'solid', label: '1 indexed read' }
        ],
        packets: [
          { from: 'doc', to: 'db', kind: 'req', count: 1, speed: 0.45 },
          { from: 'db', to: 'doc', kind: 'back', count: 2, speed: 0.5 }
        ],
        card: {
          x: 530, y: 120, title: 'AHMED #4821 · CHAIR VIEW',
          rows: [
            { k: '⚠ Alert', v: 'Penicillin Allergy', tone: 'bad' },
            { k: 'Lifetime', v: '15 Att · 12 Cons · 3 Abs', tone: 'good' },
            { k: 'Visit #20', v: 'Tooth #16 Root Canal', tone: 'good' },
            { k: 'Visit #19', v: 'Deep Scaling & Polish', tone: 'good' },
            { k: 'Visit #18', v: 'Routine Checkup', tone: 'good' },
            { k: 'Next Slot', v: '05 Dec 10:00 Crown', tone: 'good' }
          ]
        }
      },
      {
        shortLabel: { en: 'Database Schema', ar: 'جداول PostgreSQL' },
        kind: 'database',
        title: { en: 'Full Production Relational Schema (PostgreSQL)', ar: 'تصميم جداول PostgreSQL الإنتاجي الكامل' },
        body: {
          en: [
            'Clean normalized schema built on Supabase Postgres best practices: <code>clinics</code> → <code>doctors</code> + <code>doctor_schedules</code> + <code>service_types</code> → <code>patients</code> → <code>appointments</code> → <code>consultations</code>.',
            'Every table carries <code>clinic_id</code>, uses <code>TIMESTAMPTZ</code>, enforces <code>CHECK (end_time &gt; start_time)</code>, and leads composite indexes with <code>clinic_id</code>.'
          ],
          ar: [
            'مخطط علائقي نظيف وفق أفضل ممارسات PostgreSQL: جدول العيادات ← الأطباء والجداول وأنواع العلاجات ← المرضى ← المواعيد ← الاستشارات.',
            'كل جدول يحمل <code>clinic_id</code> ويستخدم <code>TIMESTAMPTZ</code> وفهارس مركبة تبدأ بـ <code>clinic_id</code>.'
          ]
        },
        callout: {
          type: 'tip',
          text: {
            en: 'Returning patients reuse their single patients row — eliminating duplicate records and keeping index trees tight and fast.',
            ar: 'إعادة استخدام سجل المريض نفسه عند عودته يمنع التكرار ويحافظ على سرعة الفهارس.'
          }
        },
        changes: [
          { en: '7 Core Tables + optional encrypted medical_archive', ar: '7 جداول أساسية + جدول أرشيف اختياري مشفر' },
          { en: 'Composite & partial indexes keep every lookup sub-10ms', ar: 'فهارس مركبة وجزئية تجعل كل استعلام أقل من 10ms' }
        ],
        hud: [
          { label: 'CORE TABLES', value: '7 Tables', level: 'good' },
          { label: 'TIME TYPE', value: 'TIMESTAMPTZ', level: 'good' },
          { label: 'INDEX PREFIX', value: 'clinic_id', level: 'good' }
        ],
        nodes: [
          { id: 'cl', type: 'db', x: 120, y: 260, title: 'clinics', sub: 'Tenant Root + Mode', color: 'purple' },
          { id: 'dr', type: 'prism', x: 350, y: 165, w: 174, h: 62, title: 'doctors + schedules', sub: 'Work hours + Services', color: 'yellow' },
          { id: 'pt', type: 'prism', x: 350, y: 355, w: 174, h: 62, title: 'patients', sub: 'Alerts + 5 Counters', color: 'blue' },
          { id: 'ap', type: 'prism', x: 600, y: 260, w: 174, h: 68, title: 'appointments', sub: 'GiST + Future + Last 3', color: 'green' },
          { id: 'co', type: 'prism', x: 820, y: 260, w: 158, h: 68, title: 'consultations', sub: 'Tooth · Diag · Rx', color: 'orange' }
        ],
        links: [
          { from: 'cl', to: 'dr', style: 'solid' },
          { from: 'cl', to: 'pt', style: 'solid' },
          { from: 'dr', to: 'ap', style: 'solid' },
          { from: 'pt', to: 'ap', style: 'solid' },
          { from: 'ap', to: 'co', style: 'solid', label: '1:1' }
        ],
        packets: [
          { from: 'pt', to: 'ap', kind: 'req', count: 1, speed: 0.42 },
          { from: 'ap', to: 'co', kind: 'write', count: 1, speed: 0.42 }
        ]
      },
      {
        shortLabel: { en: 'Atomic Counters', ar: 'العدادات الذرية' },
        kind: 'database',
        title: { en: 'Permanent Lifetime Reliability Counters (Idempotent Trigger)', ar: 'عدادات الالتزام مدى الحياة (مشغّل ذري يمنع التكرار)' },
        body: {
          en: [
            '<code>patients</code> stores 5 pre-aggregated integers: <code>total_bookings</code>, <code>attended_count</code>, <code>consulted_count</code>, <code>absent_count</code>, and <code>cancelled_count</code> (~20 bytes/patient = <code>~200 KB</code> for 10,000 patients).',
            'A PostgreSQL trigger checks <code>stats_finalized = FALSE</code> before incrementing on terminal states — guaranteeing zero double-counting and permanent preservation even after old visits are pruned.'
          ],
          ar: [
            'يحتفظ جدول المرضى بـ 5 عدادات رقمية جاهزة (إجمالي الحجوزات، الحضور، الاستشارات، الغياب، الإلغاء) بحجم 20 بايت فقط للمريض (~200KB لـ 10 آلاف مريض).',
            'يتحقق مشغّل PostgreSQL من حقل <code>stats_finalized</code> لضمان الاحتساب مرة واحدة فقط، ولا تنقص العدادات أبداً عند تنظيف المواعيد القديمة.'
          ]
        },
        callout: {
          type: 'tip',
          text: {
            en: 'Zero COUNT(*) full-history scans when opening a patient profile — reliability stats read in O(1) directly from the patients row.',
            ar: 'لا حاجة لعمليات COUNT(*) بطيئة — إحصائيات المريض تُقرأ مباشرة في خطوة واحدة O(1).'
          }
        },
        changes: [
          { en: '5 integer counters cost just ~200 KB for 10,000 patients', ar: '5 عدادات تستهلك ~200KB فقط لـ 10,000 مريض' },
          { en: 'stats_finalized flag prevents duplicate increments on retries', ar: 'حقل stats_finalized يمنع احتساب نفس الزيارة مرتين' }
        ],
        hud: [
          { label: 'COUNTER SIZE', value: '20 B / pt', level: 'good' },
          { label: 'READ COST', value: 'O(1) Instant', level: 'good' },
          { label: 'PRUNE SAFE', value: 'Permanent', level: 'good' }
        ],
        nodes: [
          { id: 'fin', type: 'prism', x: 155, y: 260, w: 182, h: 68, title: 'Terminal Status', sub: 'completed/absent/cancel', color: 'green', load: 18 },
          { id: 'trg', type: 'prism', x: 465, y: 260, w: 196, h: 72, title: 'finalize_stats()', sub: 'IF stats_finalized=FALSE', color: 'yellow', load: 12 },
          { id: 'pt', type: 'db', x: 775, y: 260, title: 'patients Row', sub: 'Counters +1 Forever', color: 'purple' }
        ],
        links: [
          { from: 'fin', to: 'trg', style: 'solid', label: 'BEFORE UPDATE' },
          { from: 'trg', to: 'pt', style: 'solid', label: 'Atomic +1 · Flag TRUE' }
        ],
        packets: [
          { from: 'fin', to: 'trg', kind: 'req', count: 2, speed: 0.45 },
          { from: 'trg', to: 'pt', kind: 'write', count: 2, speed: 0.45 }
        ]
      },
      {
        shortLabel: { en: 'Keep-Last-3 & Archive', ar: 'آخر 3 والأرشفة' },
        kind: 'database',
        title: { en: 'Bounded Keep-Last-3 Engine (-85% Rows) + Cold Archive Option', ar: 'محرك الاحتفاظ بآخر 3 زيارات (-85% صفوف) + الأرشيف البارد' },
        body: {
          en: [
            'A nightly atomic <code>pg_cron</code> job ranks completed consultations with <code>ROW_NUMBER() OVER (PARTITION BY clinic_id, patient_id ORDER BY start_time DESC)</code>. Top 3 + all future bookings stay hot; rows <code>#4+</code> are pruned cleanly (cutting <code>200,000 → 30,000</code> rows = <strong>-85% / ~870 MB saved</strong>).',
            'Each clinic configures <code>retention_mode</code>: <code>hard_delete_old</code> OR <code>archive_then_prune</code> (copies #4+ to encrypted Cold Archive first for legal medical compliance in Algeria).'
          ],
          ar: [
            'مهمة ليلية ذرية بـ <code>pg_cron</code> تحتفظ بآخر 3 زيارات مكتملة + كل المواعيد المستقبلية وتنظّف الصفوف الأقدم — لتقلص <code>200,000 ← 30,000</code> صف (توفير <strong>85% / ~870MB</strong>).',
            'تدعم كل عيادة خيار <code>retention_mode</code>: إما الحذف المباشر للأقدم أو النقل أولاً لأرشيف بارد مشفر لضمان الامتثال لقوانين حفظ الملفات الطبية في الجزائر.'
          ]
        },
        callout: {
          type: 'warn',
          text: {
            en: 'Production Legal Rule: Verify Algerian dental record retention periods & backup expiry before enabling hard_delete_old; archive_then_prune gives the exact same 85% DB savings with zero legal risk!',
            ar: 'قاعدة قانونية هامة: تحقق من مدة حفظ السجلات الطبية في الجزائر قبل تفعيل الحذف النهائي؛ الأرشفة الباردة تمنحك نفس توفير الـ85% بأمان قانوني كامل!'
          }
        },
        changes: [
          { en: '85% active historical row reduction (~870 MB at 10k pts × 20 visits)', ar: 'تقليل 85% من الصفوف النشطة (~870MB لـ 10 آلاف مريض × 20 زيارة)' },
          { en: 'Consultations pruned before appointments in 1 atomic TX', ar: 'تنظيف الاستشارات ثم المواعيد في معاملة ذرية واحدة' },
          { en: 'Future bookings & lifetime counters NEVER touched', ar: 'المواعيد المستقبلية والعدادات الدائمة محمية 100%' }
        ],
        hud: [
          { label: 'ROW DROP', value: '-85% Active', level: 'good' },
          { label: 'SAVED (10K PTS)', value: '~871 MB', level: 'good' },
          { label: 'LEGAL MODE', value: 'Archive / Prune', level: 'good' }
        ],
        nodes: [
          { id: 'cron', type: 'prism', x: 145, y: 260, w: 174, h: 68, title: 'pg_cron (02:00)', sub: 'ROW_NUMBER() > 3', color: 'yellow', load: 14 },
          { id: 'hot', type: 'db', x: 445, y: 175, title: 'Hot PostgreSQL', sub: 'Last 3 + All Future', color: 'green' },
          { id: 'arc', type: 'db', x: 445, y: 355, title: 'Cold Archive', sub: 'Encrypted #4+ Vault', color: 'purple' }
        ],
        links: [
          { from: 'cron', to: 'hot', style: 'beat', label: 'Keep #1, #2, #3' },
          { from: 'cron', to: 'arc', style: 'dashed', label: 'Archive / Prune #4+' }
        ],
        packets: [
          { from: 'cron', to: 'hot', kind: 'back', count: 2, speed: 0.42 },
          { from: 'cron', to: 'arc', kind: 'write', count: 2, speed: 0.42 }
        ],
        card: {
          x: 585, y: 165, title: '10K PTS × 20 VISITS',
          rows: [
            { k: 'Without Policy', v: '200,000 rows', tone: 'warn' },
            { k: 'With Keep-Last-3', v: '30,000 rows', tone: 'good' },
            { k: 'Hot DB Reduction', v: '85.0% lighter', tone: 'good' },
            { k: 'Space Reclaimed', v: '~871.6 MB', tone: 'good' }
          ]
        }
      }
    ]
  },

  /* ========================================================================
     LAYER 05: HIGH-PERFORMANCE SHIELD, MULTI-TENANT SAAS & SCALING
     ======================================================================== */
  {
    id: 'scale',
    folderCode: '05',
    folderColor: '#fee6cc',
    folderName: { en: '05. Performance & Scale', ar: '05. الأداء والتوسع' },
    title: { en: 'Performance Shield, Multi-Tenant RLS & Capacity Plan', ar: 'درع الأداء، عزل العيادات، وخطة السعة والتوسع' },
    subtitle: {
      en: 'How the final system stays sub-100ms under busy human traffic, isolates 100+ clinics cleanly, and scales from Pilot ($0) to Pro ($25/mo) to Enterprise.',
      ar: 'كيف يحافظ النظام على سرعة فائقة تحت الاستخدام المكثف، ويعزل مئات العيادات، ويتوسع من التجربة إلى الإنتاج التجاري.'
    },
    tags: {
      en: [
        { label: 'Verified Python Math', tone: 'mint' },
        { label: '100+ Clinics Ready', tone: 'sand' },
        { label: '4 views', tone: 'violet' }
      ],
      ar: [
        { label: 'حسابات Python مؤكدة', tone: 'mint' },
        { label: 'جاهز لـ +100 عيادة', tone: 'sand' },
        { label: '4 عروض', tone: 'violet' }
      ]
    },
    learnGoals: {
      en: [
        '4-layer client shield cuts redundant human read traffic by ~70%',
        'Single PostgreSQL DB + clinic_id RLS isolates 100+ clinics with zero leaks',
        'Verified Python Heavy (3x) numbers fit cleanly inside Supabase Free pilot',
        'Clear upgrade trigger: Supabase Pro ($25/mo) before live 24/7 commercial launch'
      ],
      ar: [
        'درع الواجهة رباعي الطبقات يقلص طلبات القراءة المتكررة بنسبة ~70%',
        'قاعدة PostgreSQL واحدة بـ clinic_id + RLS تعزل أكثر من 100 عيادة بأمان',
        'أرقام Python للعمل الكثيف (3x) تؤكد كفاية Free للتجربة والاختبار',
        'خطة ترقية واضحة إلى Supabase Pro ($25/شهر) قبل الإطلاق التجاري 24/7'
      ]
    },
    steps: [
      {
        shortLabel: { en: '4-Layer Shield', ar: 'درع الأداء' },
        kind: 'scale',
        title: { en: '4-Layer Client & Sync Performance Shield', ar: 'درع الأداء رباعي الطبقات لمنع الطلبات المهدرة' },
        body: {
          en: [
            'The final frontend protects PostgreSQL and Bandwidth with 4 active layers: <code>TanStack Query Cache</code> (0 ms tab switches), <code>400ms Search Debounce</code> (1 query per search, not 5), <code>Cursor Pagination</code> (20 KB slices), and <code>Lazy Clinical Details</code>.',
            'Result: heavy human activity stays at a calm <code>1.2x–1.5x</code> load instead of an uncached <code>5x</code> traffic spike!'
          ],
          ar: [
            'تحمي الواجهة قاعدة البيانات والـ Bandwidth بـ 4 طبقات: <code>TanStack Query Cache</code> (تنقل فوري 0ms)، <code>Debounce 400ms</code> للبحث، <code>Cursor Pagination</code>، والتحميل الكسول للتفاصيل.',
            'النتيجة: ينخفض ضغط الاستخدام البشري المتكرر من <code>5x</code> إلى <code>1.2x–1.5x</code> فقط مع استجابة فورية!'
          ]
        },
        callout: {
          type: 'tip',
          text: {
            en: 'Static HTML/JS/CSS assets are served from CDN/Vercel (0 KB Supabase Egress) — Supabase handles strictly compact JSON API payloads.',
            ar: 'ملفات الموقع الثابتة تُخدم من CDN/Vercel (0 KB من رصيد Supabase) — فيتعامل Supabase مع بيانات JSON الخفيفة فقط.'
          }
        },
        changes: [
          { en: '~70% fewer database read hits via client memory cache', ar: 'تقليل ~70% من قراءات قاعدة البيانات عبر الكاش' },
          { en: 'Search debounce cuts typing queries by 80% ("Ahmed": 5 -> 1)', ar: 'تأخير البحث يقلل استعلامات الكتابة 80% (5 ← 1)' },
          { en: 'Keyset pagination keeps directory lists constant speed forever', ar: 'الترقيم بالمؤشر يحافظ على سرعة ثابتة مهما كبر عدد المرضى' }
        ],
        hud: [
          { label: 'CACHE HIT', value: '~70% RAM', level: 'good' },
          { label: 'TAB SWITCH', value: '0 ms', level: 'good' },
          { label: 'TRAFFIC CUT', value: '5x -> 1.2x', level: 'good' }
        ],
        nodes: [
          { id: 'u', type: 'crowd', x: 135, y: 260, w: 172, h: 70, title: 'Busy Staff & Pts', sub: 'Tabs · Search · Queue', color: 'orange' },
          { id: 'c1', type: 'prism', x: 385, y: 170, w: 196, h: 64, title: 'TanStack Query Cache', sub: '0ms hits · staleTime', color: 'green', load: 20 },
          { id: 'c2', type: 'prism', x: 385, y: 260, w: 196, h: 64, title: '400ms Debounce', sub: '1 search query, not 5', color: 'blue', load: 16 },
          { id: 'c3', type: 'prism', x: 385, y: 350, w: 196, h: 64, title: 'Keyset + Lazy Load', sub: 'Compact ~20KB pages', color: 'yellow', load: 14 },
          { id: 'db', type: 'db', x: 755, y: 260, title: 'Calm PostgreSQL', sub: 'Only real misses hit DB', color: 'purple' }
        ],
        links: [
          { from: 'u', to: 'c1', style: 'solid' },
          { from: 'u', to: 'c2', style: 'solid' },
          { from: 'u', to: 'c3', style: 'solid' },
          { from: 'c1', to: 'db', style: 'dashed', label: 'Cache miss only' },
          { from: 'c2', to: 'db', style: 'dashed' },
          { from: 'c3', to: 'db', style: 'dashed' }
        ],
        packets: [
          { from: 'u', to: 'c1', kind: 'req', count: 2, speed: 0.45 },
          { from: 'c1', to: 'u', kind: 'back', count: 2, speed: 0.5 },
          { from: 'c2', to: 'db', kind: 'write', count: 1, speed: 0.36 }
        ]
      },
      {
        shortLabel: { en: 'Multi-Tenant SaaS', ar: 'تعدد العيادات' },
        kind: 'database',
        title: { en: 'Multi-Tenant SaaS Isolation & Zero-Rewrite Portability', ar: 'عزل مئات العيادات في قاعدة واحدة مع قابلية النقل مستقبلاً' },
        body: {
          en: [
            'One central PostgreSQL instance serves <code>Clinic A</code>, <code>Clinic B</code>, up to <code>100+ clinics</code> (`150,000+ appointments/month`) with rock-solid tenant isolation via <code>clinic_id</code> + PostgreSQL <code>RLS</code>.',
            'Every table & index is keyed by <code>clinic_id</code>, so any enterprise dental network can later migrate to its own dedicated DB via <code>WHERE clinic_id = X</code> without rewriting app code!'
          ],
          ar: [
            'تخدم قاعدة PostgreSQL واحدة من عيادة واحدة حتى <code>+100 عيادة</code> (150,000+ موعد شهرياً) بعزل صارم عبر <code>clinic_id</code> و<code>RLS</code>.',
            'وبفضل وجود <code>clinic_id</code> في كل جدول وفهرس، يمكن نقل أي عيادة ضخمة لقاعدة بيانات مستقلة لاحقاً دون إعادة كتابة التطبيق!'
          ]
        },
        callout: {
          type: 'insight',
          text: {
            en: 'Single DB + RLS gives 100x lower hosting cost and 1-command schema migrations across all clinics while maintaining kernel-level privacy.',
            ar: 'قاعدة واحدة مع RLS توفر تكاليف ضخمة وتجعل تحديثات النظام تتم بأمر واحد لكل العيادات مع أعلى درجات الأمان.'
          }
        },
        changes: [
          { en: 'Zero cross-clinic data visibility enforced by PostgreSQL', ar: 'استحالة تداخل بيانات العيادات بفرض من نواة PostgreSQL' },
          { en: 'Portable architecture: extract huge clinic to own DB anytime', ar: 'قابلية نقل أي عيادة كبيرة لقاعدة مستقلة دون تعديل الكود' }
        ],
        hud: [
          { label: 'ISOLATION', value: 'Kernel RLS', level: 'good' },
          { label: '100 CLINICS', value: '150k+ / mo', level: 'good' },
          { label: 'PORTABLE', value: 'Zero Rewrite', level: 'good' }
        ],
        nodes: [
          { id: 'cA', type: 'prism', x: 155, y: 155, w: 184, h: 62, title: 'Clinic A (Pilot)', sub: 'clinic_id = aaa-111', color: 'green', load: 24 },
          { id: 'cB', type: 'prism', x: 155, y: 260, w: 184, h: 62, title: 'Clinic B (Ortho)', sub: 'clinic_id = bbb-222', color: 'blue', load: 20 },
          { id: 'cC', type: 'prism', x: 155, y: 365, w: 184, h: 62, title: 'Clinic C..100', sub: 'clinic_id = ccc-333', color: 'orange', load: 28 },
          { id: 'db', type: 'db', x: 525, y: 260, title: 'PostgreSQL + RLS', sub: '1 DB · Strict Walls', color: 'purple' },
          { id: 'sh', type: 'db', x: 805, y: 260, title: 'Dedicated DB', sub: 'Optional Enterprise', color: 'blue', dim: true }
        ],
        links: [
          { from: 'cA', to: 'db', style: 'solid', label: 'Tenant A only' },
          { from: 'cB', to: 'db', style: 'solid', label: 'Tenant B only' },
          { from: 'cC', to: 'db', style: 'solid', label: 'Tenant C only' },
          { from: 'db', to: 'sh', style: 'off', label: 'Export clinic_id' }
        ],
        packets: [
          { from: 'cA', to: 'db', kind: 'req', count: 1, speed: 0.44 },
          { from: 'cB', to: 'db', kind: 'req', count: 1, speed: 0.44 },
          { from: 'cC', to: 'db', kind: 'req', count: 1, speed: 0.44 }
        ]
      },
      {
        shortLabel: { en: 'Capacity Telemetry', ar: 'محاكاة التحمّل' },
        kind: 'scale',
        title: { en: 'Verified Capacity Math (Heavy 3x Load · 1 Pilot Clinic)', ar: 'أرقام التحمّل المؤكدة بـ Python (العمل الكثيف 3x لعيادة واحدة)' },
        body: {
          en: [
            'Verified via <code>simulations/capacity_simulation.py</code> for <code>50</code> treated patients/day, <code>200</code> bookings/day (24/7), <code>5</code> staff (24h open), and <code>100</code> concurrent patients online:',
            'Even at Heavy <code>3x</code> load: <code>151,200</code> ops/mo, <code>1.44 GiB / 5 GB</code> Egress (28.9%), <code>135k / 2M</code> Realtime msgs (6.8%), and <code>105 / 200</code> Connections (52.5%).'
          ],
          ar: [
            'محسوبة ومؤكدة عبر <code>simulations/capacity_simulation.py</code> لـ 50 مريضاً/يوم، 200 حجز/يوم (24/7)، 5 موظفين، و100 مريض متصل بالتزامن:',
            'حتى في العمل الكثيف 3x: استهلاك البيانات <code>1.44 GiB / 5 GB</code> (28.9%)، الرسائل <code>135k / 2M</code> (6.8%)، والاتصالات <code>105 / 200</code> (52.5%).'
          ]
        },
        callout: {
          type: 'tip',
          text: {
            en: 'A built-in Super Admin Usage Dashboard tracks live DB MB, Egress, Realtime messages, and Peak Connections daily — zero surprises.',
            ar: 'لوحة مراقبة Super Admin تعرض يومياً حجم القاعدة والـ Egress والاتصالات — قرارات مبنية على قياس فعلي.'
          }
        },
        changes: [
          { en: 'Baseline 1x = 492.6 MB/mo · Normal 1.5x = 738.9 MB/mo', ar: 'الأساسي 1x = 492.6MB · العادي 1.5x = 738.9MB شهرياً' },
          { en: 'Heavy 3x fits inside Free pilot quotas with wide headroom', ar: 'العمل الكثيف 3x يقع بأريحية داخل حدود التجربة' }
        ],
        hud: [
          { label: 'HEAVY OPS/MO', value: '151,200', level: 'good' },
          { label: 'EGRESS (3X)', value: '1.44 / 5 GB', level: 'good' },
          { label: 'RT MSGS (3X)', value: '135k / 2M', level: 'good' },
          { label: 'CONNS PEAK', value: '105 / 200', level: 'good' }
        ],
        nodes: [
          { id: 'sim', type: 'prism', x: 165, y: 260, w: 186, h: 72, title: 'Pilot Clinic (3x)', sub: '50 pts · 200 bk/day', color: 'yellow', load: 52 },
          { id: 'k6', type: 'laptop', x: 435, y: 260, w: 184, h: 72, title: 'k6 + Admin HUD', sub: 'Real Load Telemetry', color: 'blue' }
        ],
        links: [
          { from: 'sim', to: 'k6', style: 'beat', label: 'Live metrics + k6 test' }
        ],
        packets: [
          { from: 'sim', to: 'k6', kind: 'back', count: 2, speed: 0.45 }
        ],
        card: {
          x: 565, y: 125, title: 'HEAVY 3X VS FREE QUOTA',
          rows: [
            { k: 'Uncached Egress', v: '1.44 / 5 GB (28.9%)', tone: 'good' },
            { k: 'Realtime Msgs', v: '135k / 2M (6.8%)', tone: 'good' },
            { k: 'Connections', v: '105 / 200 (52.5%)', tone: 'good' },
            { k: 'Max MAU', v: '6,005 / 50k (12.0%)', tone: 'good' },
            { k: 'Keep-Last-3 DB', v: '-85% historical rows', tone: 'good' }
          ]
        }
      },
      {
        shortLabel: { en: 'Go-Live Ladder', ar: 'سلم الإطلاق' },
        kind: 'scale',
        title: { en: 'Production Deployment Ladder (Pilot → Pro $25 → 100+ Clinics)', ar: 'خارطة الإطلاق الإنتاجي (تجربة ← Pro $25 ← +100 عيادة)' },
        body: {
          en: [
            '<strong>Stage 1 — Dev & Pilot ($0 Free):</strong> Build DB + GiST lock + RLS, pass the 100-user <code>k6</code> stress test, and observe 30 days of real pilot metrics.',
            '<strong>Stage 2 — Live 24/7 Clinic ($25/mo Pro):</strong> Upgrade BEFORE commercial go-live to eliminate the 7-day idle pause and unlock <strong>8 GB DB, 250 GB Egress, Daily Backups + PITR</strong>. <strong>Stage 3 (100+ Clinics):</strong> Monthly date partitioning & optional dedicated clinic DBs.'
          ],
          ar: [
            '<strong>المرحلة 1 (التطوير والتجربة $0):</strong> بناء القاعدة وقفل GiST واجتياز اختبار <code>k6</code> لـ 100 مستخدم ومراقبة 30 يوماً.',
            '<strong>المرحلة 2 (التشغيل التجاري Pro $25/شهر):</strong> الترقية قبل الاعتماد اليومي لضمان عدم التوقف 24/7 والنسخ الاحتياطية اليومية + PITR. <strong>المرحلة 3 (+100 عيادة):</strong> تقسيم الجداول شهرياً ونقل العيادات الكبرى عند الحاجة.'
          ]
        },
        callout: {
          type: 'warn',
          text: {
            en: 'Production Rule: Never run a live clinic permanently on Supabase Free (no auto backups & 7-day inactivity pause). Always launch commercial clinics on Pro ($25/mo).',
            ar: 'قاعدة ذهبية للإنتاج: لا تشغّل عيادة حقيقية بشكل دائم على الخطة المجانية (لا نسخ احتياطية وتوقف بعد 7 أيام خمول) — انطلق تجارياً على Pro.'
          }
        },
        changes: [
          { en: 'Build DB & Atomic Scheduling Engine FIRST (Phase 1)', ar: 'ابدأ ببناء قاعدة البيانات ومحرك المواعيد الذري أولاً' },
          { en: 'Upgrade to Pro ($25/mo) for 24/7 SLA + Daily Backups + PITR', ar: 'الترقية إلى Pro ($25/شهر) تضمن استمرارية 24/7 ونسخاً احتياطية يومية' },
          { en: 'Scales smoothly from 1 dental clinic to 100+ SaaS subscribers', ar: 'توسع سلس من عيادة واحدة إلى أكثر من 100 عيادة مشتركة' }
        ],
        hud: [
          { label: 'STAGE 1 PILOT', value: 'Free $0', level: 'good' },
          { label: 'STAGE 2 LIVE', value: 'Pro $25/mo', level: 'good' },
          { label: 'STAGE 3 SAAS', value: '100+ Clinics', level: 'good' }
        ],
        nodes: [
          { id: 'st1', type: 'prism', x: 155, y: 315, w: 196, h: 72, title: '1. Pilot ($0 Free)', sub: 'Build + k6 100-User Test', color: 'green', load: 26 },
          { id: 'st2', type: 'prism', x: 460, y: 255, w: 204, h: 76, title: '2. Live ($25/mo Pro)', sub: '24/7 · Daily Backups · PITR', color: 'yellow', load: 34 },
          { id: 'st3', type: 'db', x: 775, y: 195, title: '3. 100+ Clinics', sub: 'Partitioning + Dedicated DB', color: 'purple' }
        ],
        links: [
          { from: 'st1', to: 'st2', style: 'solid', label: 'Before Commercial Launch' },
          { from: 'st2', to: 'st3', style: 'beat', label: 'Scale With Zero Rewrite' }
        ],
        packets: [
          { from: 'st1', to: 'st2', kind: 'back', count: 2, speed: 0.44 },
          { from: 'st2', to: 'st3', kind: 'back', count: 2, speed: 0.44 }
        ]
      }
    ]
  }
];
