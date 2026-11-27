/* ==========================================================================
   Dentist Clinic Smart Management System — Interactive 5-Lesson Data
   Bilingual (EN / AR) progressive step-by-step storytelling
   ========================================================================== */

window.DENTIST_UI_TEXT = {
  en: {
    brand: 'Dentist Clinic · <mark>Designed to Scale</mark>',
    searchPlaceholder: 'Search lessons & concepts... (Ctrl K)',
    langBtn: 'العربية',
    sidebarEyebrow: 'SYSTEM BLUEPRINT · 5 MODULES',
    progressLabel: 'PROGRESS',
    docsLink: '← Back to Markdown Docs',
    replay: 'Replay',
    pause: 'Pause',
    play: 'Play',
    inThisLesson: 'IN THIS LESSON',
    whatChanged: 'WHAT CHANGED',
    youllLearn: "YOU'LL LEARN",
    back: '← Back',
    nextPrefix: 'Next: ',
    nextLesson: 'Next Module →',
    finishGuide: 'Restart Module 1 ↺',
    kbHint: '<kbd>←</kbd><kbd>→</kbd> step · <kbd>R</kbd> replay · <kbd>Space</kbd> pause',
    stepOf: (cur, tot) => `Step ${cur} of ${tot}`,
    stepShort: (cur, tot) => `STEP ${cur} / ${tot}`,
    moduleOf: (idx, tot, folder) => `${folder} / Module ${idx} of ${tot}`,
    kinds: { problem: 'PROBLEM', technique: 'TECHNIQUE', insight: 'INSIGHT', recap: 'RECAP' },
    callouts: { insight: 'KEY IDEA', tip: 'GOOD TO KNOW', warn: 'WATCH OUT', next: 'COMING UP' },
    legend: {
      req: 'booking / request',
      back: 'confirmed / live push',
      slow: 'delayed / heavy',
      write: 'db write / lock',
      kill: 'conflict blocked'
    }
  },
  ar: {
    brand: 'نظام عيادة الأسنان · <mark>معمارية تفاعلية</mark>',
    searchPlaceholder: 'ابحث في الدروس والمفاهيم... (Ctrl K)',
    langBtn: 'English',
    sidebarEyebrow: 'مخطط النظام · 5 وحدات',
    progressLabel: 'التقدم',
    docsLink: 'العودة إلى ملفات الشرح →',
    replay: 'إعادة',
    pause: 'إيقاف',
    play: 'تشغيل',
    inThisLesson: 'خطوات هذا الدرس',
    whatChanged: 'ما الذي تغيّر؟',
    youllLearn: 'ستتعلم في هذا الدرس',
    back: '→ السابق',
    nextPrefix: 'التالي: ',
    nextLesson: 'الوحدة التالية ←',
    finishGuide: 'إعادة من الوحدة 1 ↺',
    kbHint: '<kbd>←</kbd><kbd>→</kbd> تنقّل · <kbd>R</kbd> إعادة · <kbd>Space</kbd> إيقاف',
    stepOf: (cur, tot) => `الخطوة ${cur} من ${tot}`,
    stepShort: (cur, tot) => `خطوة ${cur} / ${tot}`,
    moduleOf: (idx, tot, folder) => `${folder} / وحدة ${idx} من ${tot}`,
    kinds: { problem: 'المشكلة', technique: 'التقنية', insight: 'فكرة أساسية', recap: 'ملخص' },
    callouts: { insight: 'الفكرة الذهبية', tip: 'معلومة مفيدة', warn: 'انتبه هنا', next: 'الخطوة القادمة' },
    legend: {
      req: 'طلب / حجز',
      back: 'تأكيد / مزامنة فورية',
      slow: 'تأخير / ضغط',
      write: 'كتابة / قفل قاعدة البيانات',
      kill: 'تعارض مرفوض تلقائياً'
    }
  }
};

window.DENTIST_LESSONS = [
  /* ========================================================================
     MODULE 1: THE CLINIC PROBLEM & FULL PATIENT JOURNEY
     ======================================================================== */
  {
    id: 'journey',
    folderCode: '01',
    folderColor: '#f6e6c9',
    folderName: { en: '01. Vision & Journey', ar: '01. الرؤية ورحلة المريض' },
    title: { en: 'The Clinic Problem & Full Patient Journey', ar: 'مشكلة العيادة ورحلة المريض الكاملة' },
    subtitle: {
      en: 'From overcrowded waiting rooms to one calm 24/7 synchronized digital dental clinic.',
      ar: 'من ازدحام قاعات الانتظار وفوضى المواعيد إلى عيادة رقمية منظمة تعمل 24/7.'
    },
    tags: {
      en: [
        { label: '4 min', tone: 'sand' },
        { label: 'Human-First', tone: 'mint' },
        { label: '6 steps', tone: 'violet' }
      ],
      ar: [
        { label: '4 دقائق', tone: 'sand' },
        { label: 'شرح مبسط', tone: 'mint' },
        { label: '6 خطوات', tone: 'violet' }
      ]
    },
    learnGoals: {
      en: [
        'Why paper/phone bookings create 2-hour waiting room pileups',
        'How 24/7 self-service booking works while clinic staff sleep',
        'How Reception, Dentist, and Patient stay synced on one database',
        'Why separating Scheduling, Live Queue, and Patient Memory wins'
      ],
      ar: [
        'لماذا يسبب الحجز العشوائي ازدحاماً وانتظاراً لساعات',
        'كيف يعمل الحجز التلقائي 24/7 حتى خارج ساعات عمل العيادة',
        'كيف تتزامن شاشات الاستقبال والطبيب والمريض لحظياً',
        'لماذا نفصل النظام إلى 3 محركات مستقلة'
      ]
    },
    steps: [
      {
        shortLabel: { en: 'The Chaos', ar: 'الفوضى' },
        kind: 'problem',
        title: { en: 'Everyone arrives at 09:00 and waits 2 hours', ar: 'الجميع يصل مبكراً وينتظر لساعات' },
        body: {
          en: [
            'In a traditional dental clinic, patients book randomly by phone or walk in early. Two people get promised the same slot, long procedures derail the day, and nobody knows who is next.',
            'When a patient finally reaches the chair, the dentist wastes precious minutes searching paper folders to remember what tooth was treated last time.'
          ],
          ar: [
            'في العيادات التقليدية، يحجز المرضى عشوائياً ويتجمعون في وقت واحد. تتداخل المواعيد، وتؤخر العمليات الطويلة بقية اليوم، ولا يعرف أحد متى سيدخل.',
            'وعندما يدخل المريض أخيراً، يضيع وقت الطبيب في البحث عن تفاصيل الزيارة السابقة وما يعاني منه المريض.'
          ]
        },
        callout: {
          type: 'warn',
          text: {
            en: 'A single 10-hour dental clinic treats ~50 patients/day and takes up to 200 future bookings/day. Paper notebooks collapse at this speed.',
            ar: 'عيادة تعمل 10 ساعات تعالج ~50 مريضاً يومياً وتستقبل حتى 200 حجز مستقبلي يومياً — التنظيم اليدوي ينهار تماماً.'
          }
        },
        changes: [
          { op: 'mod', en: 'Waiting room load: 100% overloaded', ar: 'ضغط قاعة الانتظار: 100% مزدحم' },
          { op: 'mod', en: 'Double-bookings & missing history', ar: 'تداخل مواعيد + غياب السجل الطبي' }
        ],
        hud: [
          { label: 'WAIT TIME', value: '120 min', level: 'bad' },
          { label: 'CONFLICTS', value: 'Frequent', level: 'bad' },
          { label: 'CHAIR CONTEXT', value: 'Missing', level: 'bad' }
        ],
        nodes: [
          { id: 'crowd', type: 'crowd', x: 185, y: 240, title: '50 Patients/day', sub: 'Random arrival', color: 'orange' },
          { id: 'desk', type: 'prism', x: 540, y: 240, title: 'Manual Clinic Desk', sub: 'Paper + Phone', color: 'red', load: 100 }
        ],
        links: [
          { from: 'crowd', to: 'desk', style: 'cut', label: 'Walk-ins & random calls' }
        ],
        packets: [
          { from: 'crowd', to: 'desk', kind: 'slow', count: 4, speed: 0.45, bounce: true }
        ],
        card: {
          x: 560, y: 315, title: 'DAILY PAIN POINTS',
          rows: [
            { k: 'Waiting room', v: 'Overcrowded', tone: 'bad' },
            { k: 'Conflicts', v: 'Double-booked', tone: 'bad' },
            { k: 'Last visit?', v: 'Unknown', tone: 'bad' }
          ]
        }
      },
      {
        shortLabel: { en: '24/7 Portal', ar: 'بوابة 24/7' },
        kind: 'technique',
        title: { en: 'Ahmed books a valid slot at 3:00 AM', ar: 'أحمد يحجز موعداً الساعة 3 صباحاً' },
        body: {
          en: [
            'We introduce a <code>24/7 Patient Web & Mobile Portal</code> backed by <code>PostgreSQL</code>. Ahmed logs in once — his name and phone are already saved in his profile.',
            'He sees ONLY genuine free slots matching Dr. Karim’s working hours and treatment length, clicks <code>10:00 AM</code>, and gets instant confirmation while staff sleep.'
          ],
          ar: [
            'نطلق بوابة حجز متاحة 24/7 مرتبطة مباشرة بقاعدة بيانات <code>PostgreSQL</code>. يسجل أحمد مرة واحدة فقط دون إعادة إدخال بياناته.',
            'يرى الأوقات المتاحة فعلياً فقط حسب جدول الطبيب ومدة العلاج، ويؤكد حجزه الساعة <code>10:00</code> تلقائياً بينما العيادة مغلقة.'
          ]
        },
        callout: {
          type: 'insight',
          text: {
            en: 'Clinic staff never need to leave an app open overnight — PostgreSQL validates and stores 24/7 bookings automatically.',
            ar: 'لا يحتاج الطبيب أو الاستقبال لإبقاء التطبيق مفتوحاً ليلاً — قاعدة البيانات تستقبل وتحفظ الحجوزات تلقائياً.'
          }
        },
        changes: [
          { op: 'add', en: '24/7 Booking Portal + PostgreSQL', ar: 'بوابة حجز 24/7 + PostgreSQL' },
          { op: 'mod', en: 'Double-bookings dropped to 0%', ar: 'تداخل المواعيد انخفض إلى 0%' }
        ],
        hud: [
          { label: 'BOOKING', value: '24/7 Auto', level: 'good' },
          { label: 'CONFLICTS', value: '0%', level: 'good' },
          { label: 'RE-TYPING', value: 'Never', level: 'good' }
        ],
        nodes: [
          { id: 'patient', type: 'laptop', x: 145, y: 245, title: 'Ahmed (03:00 AM)', sub: 'Profile saved once', color: 'orange' },
          { id: 'sched', type: 'prism', x: 425, y: 245, title: 'Scheduling Engine', sub: 'Work hours + Lock', color: 'yellow', load: 24 },
          { id: 'db', type: 'db', x: 695, y: 245, title: 'PostgreSQL', sub: 'Slots & Profiles', color: 'purple' }
        ],
        links: [
          { from: 'patient', to: 'sched', style: 'solid', label: 'POST /book 10:00' },
          { from: 'sched', to: 'db', style: 'solid', label: 'Atomic INSERT' }
        ],
        packets: [
          { from: 'patient', to: 'sched', kind: 'req', count: 2, speed: 0.42 },
          { from: 'sched', to: 'db', kind: 'write', count: 2, speed: 0.42 },
          { from: 'db', to: 'patient', kind: 'back', count: 1, speed: 0.36 }
        ]
      },
      {
        shortLabel: { en: 'Morning Desk', ar: 'لوحة الصباح' },
        kind: 'technique',
        title: { en: '08:00 AM — Receptionist sees every booking ready', ar: '08:00 صباحاً — الاستقبال يرى كل الحجوزات جاهزة' },
        body: {
          en: [
            'When Nadia opens the <code>Receptionist Desk</code> in the morning, every overnight booking is already organized by doctor.',
            'When Ahmed walks through the door, one click on <code>Check-In</code> moves him cleanly into Today’s Live Queue.'
          ],
          ar: [
            'عندما تفتح موظفة الاستقبال اللوحة صباحاً، تجد كل الحجوزات الليلية منظمة تلقائياً حسب جدول كل طبيب.',
            'وبنقرة واحدة عند وصول أحمد، ينتقل مباشرة إلى طابور الانتظار الحي لليوم.'
          ]
        },
        callout: {
          type: 'tip',
          text: {
            en: 'Patients booked for next week stay quietly in PostgreSQL — only today’s checked-in patients enter the Live Queue.',
            ar: 'المرضى المحجوزون للأسبوع القادم لا يدخلون طابور اليوم — فقط من وصلوا فعلياً.'
          }
        },
        changes: [
          { op: 'add', en: 'Receptionist Desk + Live Queue Engine', ar: 'لوحة الاستقبال + محرك الطابور الحي' },
          { op: 'mod', en: 'Schedule synced automatically at 08:00', ar: 'مزامنة تلقائية للجدول صباحاً' }
        ],
        hud: [
          { label: 'CHECK-IN', value: '1 Click', level: 'good' },
          { label: 'QUEUE ORDER', value: 'Exact', level: 'good' },
          { label: 'PAPERWORK', value: '0 sheets', level: 'good' }
        ],
        nodes: [
          { id: 'db', type: 'db', x: 170, y: 245, title: 'PostgreSQL', sub: 'Overnight bookings', color: 'purple' },
          { id: 'desk', type: 'prism', x: 430, y: 245, title: 'Receptionist Desk', sub: 'Check-In -> Queue', color: 'green', load: 30 },
          { id: 'queue', type: 'prism', x: 690, y: 245, title: 'Live Queue Engine', sub: 'Dynamic ETAs', color: 'green', load: 28 }
        ],
        links: [
          { from: 'db', to: 'desk', style: 'solid', label: 'Today schedule' },
          { from: 'desk', to: 'queue', style: 'beat', label: 'status = waiting' }
        ],
        packets: [
          { from: 'db', to: 'desk', kind: 'back', count: 2, speed: 0.4 },
          { from: 'desk', to: 'queue', kind: 'req', count: 2, speed: 0.45 }
        ]
      },
      {
        shortLabel: { en: 'Live Sync', ar: 'مزامنة لحظية' },
        kind: 'insight',
        title: { en: 'Smart arrival alerts empty the waiting room', ar: 'التنبيهات الذكية تمنع ازدحام القاعة' },
        body: {
          en: [
            'Instead of telling 15 patients to sit inside the clinic for hours, the <code>Realtime Sync Engine</code> pushes live wait-time updates directly to each patient’s phone.',
            'Patient #4 stays comfortably at home until their turn is ~20 minutes away.'
          ],
          ar: [
            'بدلاً من تكدس 15 مريضاً داخل العيادة، يرسل محرك المزامنة اللحظية وقت الانتظار المتوقع لهاتف كل مريض.',
            'يبقى المريض رقم 4 في منزله حتى يصله تنبيه باقتراب دوره قبل ~20 دقيقة.'
          ]
        },
        callout: {
          type: 'insight',
          text: {
            en: 'Patients wait at home instead of in plastic chairs — reducing perceived wait time by more than 70%.',
            ar: 'ينتظر المريض في منزله بدلاً من قاعة مزدحمة — مما يحسّن تجربته بشكل جذري.'
          }
        },
        changes: [
          { op: 'add', en: 'Realtime Broadcast + Smart Arrival Push', ar: 'بث لحظي + إشعار وقت الحضور' },
          { op: 'mod', en: 'In-clinic wait: 120m -> ~12m', ar: 'الانتظار داخل العيادة: 120د ← ~12د' }
        ],
        hud: [
          { label: 'IN-CLINIC WAIT', value: '~12 min', level: 'good' },
          { label: 'SYNC LATENCY', value: '< 300 ms', level: 'good' },
          { label: 'CROWDING', value: 'Eliminated', level: 'good' }
        ],
        nodes: [
          { id: 'queue', type: 'prism', x: 215, y: 245, title: 'Live Queue Engine', sub: 'ETA recalculated', color: 'green', load: 32 },
          { id: 'rt', type: 'prism', x: 465, y: 245, title: 'Realtime Broadcast', sub: 'Scoped channels', color: 'green', load: 18 },
          { id: 'phone', type: 'laptop', x: 705, y: 170, title: 'Patient #4 Phone', sub: 'Leave home in 15m!', color: 'orange' },
          { id: 'tv', type: 'laptop', x: 705, y: 325, title: 'Clinic Screens', sub: 'Desk + Dentist', color: 'blue' }
        ],
        links: [
          { from: 'queue', to: 'rt', style: 'beat', label: 'queue.updated' },
          { from: 'rt', to: 'phone', style: 'beat', label: 'ETA: 20 min' },
          { from: 'rt', to: 'tv', style: 'beat', label: 'Next: #2 Mohamed' }
        ],
        packets: [
          { from: 'queue', to: 'rt', kind: 'back', count: 2, speed: 0.48 },
          { from: 'rt', to: 'phone', kind: 'back', count: 2, speed: 0.45 },
          { from: 'rt', to: 'tv', kind: 'back', count: 2, speed: 0.45 }
        ]
      },
      {
        shortLabel: { en: 'Chair Recall', ar: 'كرسي الطبيب' },
        kind: 'technique',
        title: { en: 'Dentist sees allergies & Last 3 Visits in <100ms', ar: 'الطبيب يرى الحساسية وآخر 3 زيارات في أقل من 100ms' },
        body: {
          en: [
            'The instant Ahmed enters the room, Dr. Karim’s chair screen loads his <code>Medical Alerts</code>, lifetime reliability counters, and <code>Last 3 Completed Visits</code>.',
            'Dr. Karim sees *"Penicillin Allergy · Tooth #16 Root Canal Phase 1 done Nov 14"* immediately — zero guesswork.'
          ],
          ar: [
            'بمجرد دخول أحمد، تعرض شاشة الطبيب فوراً التنبيهات الطبية، إحصائيات الحضور والغياب، وآخر 3 استشارات وعلاجات.',
            'يعرف الطبيب في ثانيتين: "حساسية بنسلين · علاج عصب للسن #16 في 14 نوفمبر" دون بحث أو نسيان.'
          ]
        },
        callout: {
          type: 'tip',
          text: {
            en: 'When Dr. Karim clicks Finish Visit, one atomic transaction saves the note, updates counters, and notifies the next patient.',
            ar: 'عند إنهاء الاستشارة، معاملة ذرية واحدة تحفظ العلاج، وتحدّث الإحصائيات، وتستدعي المريض التالي.'
          }
        },
        changes: [
          { op: 'add', en: 'Dentist Chair View + Patient Memory Engine', ar: 'واجهة الطبيب + ذاكرة المريض' },
          { op: 'mod', en: 'Chair recall time: 5 min -> <100 ms', ar: 'زمن قراءة التاريخ: 5د ← أقل من 100ms' }
        ],
        hud: [
          { label: 'CHAIR LOAD', value: '< 100 ms', level: 'good' },
          { label: 'LAST VISITS', value: '3 Instant', level: 'good' },
          { label: 'ALERTS', value: 'Visible', level: 'good' }
        ],
        nodes: [
          { id: 'doc', type: 'laptop', x: 175, y: 245, title: 'Dr. Karim Chair', sub: 'Instant clinical card', color: 'blue' },
          { id: 'mem', type: 'prism', x: 445, y: 245, title: 'Patient Memory', sub: 'Alerts + Last 3', color: 'blue', load: 22 },
          { id: 'db', type: 'db', x: 700, y: 245, title: 'PostgreSQL', sub: 'Hot 3-visit window', color: 'purple' }
        ],
        links: [
          { from: 'doc', to: 'mem', style: 'solid', label: 'GET /patient/4821' },
          { from: 'mem', to: 'db', style: 'solid', label: 'Indexed top-3 read' }
        ],
        packets: [
          { from: 'doc', to: 'mem', kind: 'req', count: 1, speed: 0.45 },
          { from: 'db', to: 'doc', kind: 'back', count: 2, speed: 0.5 }
        ],
        card: {
          x: 525, y: 318, title: 'CHAIR SNAPSHOT',
          rows: [
            { k: 'Alert', v: 'Penicillin Allergy', tone: 'bad' },
            { k: 'Last Visit', v: 'Tooth #16 Root Canal', tone: 'good' },
            { k: 'Reliability', v: '15 Attended · 3 Absent', tone: 'good' }
          ]
        }
      },
      {
        shortLabel: { en: 'Recap', ar: 'الملخص' },
        kind: 'recap',
        title: { en: 'Three clean engines, one calm dental clinic', ar: 'ثلاثة محركات منظمة لعيادة هادئة وسريعة' },
        body: {
          en: [
            'By connecting Patient, Receptionist, Dentist, and Admin through <code>3 Core Engines</code> on one PostgreSQL + Realtime foundation, every human wins.',
            'Next, we zoom into Engine #1 to see how we make double-bookings 100% impossible.'
          ],
          ar: [
            'بربط المريض والاستقبال والطبيب والإدارة عبر 3 محركات متخصصة على قاعدة PostgreSQL واحدة، تنتهي الفوضى تماماً.',
            'في الوحدة القادمة سنفكك المحرك الأول: كيف نمنع تداخل المواعيد بنسبة 100%.'
          ]
        },
        callout: {
          type: 'next',
          text: {
            en: 'Coming up in Module 02: What happens when 100 patients click 10:00 AM in the exact same millisecond?',
            ar: 'قادم في الوحدة 02: ماذا يحدث لو ضغط 100 مريض على الساعة 10:00 في نفس الملي ثانية؟'
          }
        },
        changes: [
          { op: 'add', en: 'Full 3-Engine Architecture Complete', ar: 'اكتمال المعمارية ذات المحركات الثلاثة' }
        ],
        hud: [
          { label: 'WAIT TIME', value: '~12 min', level: 'good' },
          { label: 'CONFLICTS', value: '0%', level: 'good' },
          { label: 'CHAIR LOAD', value: '< 100 ms', level: 'good' },
          { label: 'UPTIME GOAL', value: '24/7 Sync', level: 'good' }
        ],
        nodes: [
          { id: 'actors', type: 'crowd', x: 140, y: 245, title: 'Patient · Desk · Doc', sub: 'Unified Next.js', color: 'orange' },
          { id: 'e1', type: 'prism', x: 405, y: 145, title: '1. Scheduling', sub: 'Zero overlaps', color: 'yellow', load: 24 },
          { id: 'e2', type: 'prism', x: 405, y: 255, title: '2. Live Queue', sub: 'Dynamic ETAs', color: 'green', load: 30 },
          { id: 'e3', type: 'prism', x: 405, y: 365, title: '3. Patient Memory', sub: 'Last 3 + Stats', color: 'blue', load: 20 },
          { id: 'db', type: 'db', x: 690, y: 255, title: 'PostgreSQL + RT', sub: 'Multi-Tenant SaaS', color: 'purple' }
        ],
        links: [
          { from: 'actors', to: 'e1', style: 'solid' },
          { from: 'actors', to: 'e2', style: 'beat' },
          { from: 'actors', to: 'e3', style: 'solid' },
          { from: 'e1', to: 'db', style: 'solid' },
          { from: 'e2', to: 'db', style: 'beat' },
          { from: 'e3', to: 'db', style: 'solid' }
        ],
        packets: [
          { from: 'actors', to: 'e1', kind: 'req', count: 1, speed: 0.42 },
          { from: 'e2', to: 'actors', kind: 'back', count: 2, speed: 0.46 },
          { from: 'e3', to: 'db', kind: 'write', count: 1, speed: 0.42 }
        ]
      }
    ]
  },

  /* ========================================================================
     MODULE 2: ZERO-CONFLICT APPOINTMENT SCHEDULING ENGINE
     ======================================================================== */
  {
    id: 'scheduling',
    folderCode: '02',
    folderColor: '#fee7b8',
    folderName: { en: '02. Scheduling Engine', ar: '02. محرك المواعيد' },
    title: { en: 'Zero-Conflict Automated Scheduling Engine', ar: 'محرك المواعيد الذكي بدون أي تداخل' },
    subtitle: {
      en: 'Respecting doctor work hours, variable dental durations, and atomic PostgreSQL locks under 100x concurrent clicks.',
      ar: 'احترام ساعات عمل الطبيب، مدة كل علاج، وقفل PostgreSQL الذري أمام 100 حجز متزامن.'
    },
    tags: {
      en: [
        { label: '5 min', tone: 'sand' },
        { label: 'Core Problem #1', tone: 'mint' },
        { label: '6 steps', tone: 'violet' }
      ],
      ar: [
        { label: '5 دقائق', tone: 'sand' },
        { label: 'المشكلة الرئيسية #1', tone: 'mint' },
        { label: '6 خطوات', tone: 'violet' }
      ]
    },
    learnGoals: {
      en: [
        'Why each dentist must own an independent work calendar',
        'How variable procedure lengths (10/15/30/45m) prevent schedule drift',
        'Why frontend or SELECT-then-INSERT checks fail race conditions',
        'How PostgreSQL EXCLUDE USING gist guarantees strictly 1 winner out of 100'
      ],
      ar: [
        'لماذا يجب أن يملك كل طبيب جدولاً مستقلاً خاصاً به',
        'كيف تمنع المدد المتغيرة للعلاجات تراكم التأخيرات',
        'لماذا تفشل فحوصات الواجهة وحدها في منع الحجز المكرر',
        'كيف يضمن قيد PostgreSQL EXCLUDE فائزاً واحداً فقط من بين 100'
      ]
    },
    steps: [
      {
        shortLabel: { en: 'Manual Trap', ar: 'خطر العشوائية' },
        kind: 'problem',
        title: { en: 'Free-form times & fixed 15m blocks cause pileups', ar: 'اختيار وقت عشوائي أو مدة ثابتة يسبب الكارثة' },
        body: {
          en: [
            'If staff type any random time or force every dental patient into a flat 15-minute slot, a 35-minute root canal immediately collides with the next two patients.',
            'Even worse, sharing one calendar across multiple dentists hides who is actually free.'
          ],
          ar: [
            'إذا كان الحجز عشوائياً أو بمدة ثابتة 15 دقيقة للجميع، فإن علاج عصب يستغرق 35 دقيقة سيتصادم فوراً مع المريضين التاليين.',
            'ومشاركة جدول واحد لجميع الأطباء تجعل الفوضى مضاعفة.'
          ]
        },
        callout: {
          type: 'warn',
          text: {
            en: 'Rule #1: Never let users type arbitrary times. Every dentist has their own schedule and valid slots are computed automatically.',
            ar: 'القاعدة الذهبية: لا تسمح بإدخال ساعات عشوائية — كل طبيب له جدوله الخاص وتُحسب الأوقات المتاحة آلياً.'
          }
        },
        changes: [
          { op: 'mod', en: 'Root canal overflows 15m slot (+20m)', ar: 'علاج العصب يتجاوز 15 دقيقة (+20د)' }
        ],
        hud: [
          { label: 'SLOT RULE', value: 'Random', level: 'bad' },
          { label: 'DRIFT BY NOON', value: '+45 min', level: 'bad' }
        ],
        nodes: [
          { id: 'c1', type: 'laptop', x: 185, y: 245, title: 'Random Picker', sub: 'User types 10:07', color: 'red' },
          { id: 'cal', type: 'prism', x: 525, y: 245, title: 'Shared Flat Grid', sub: '15m for everything!', color: 'red', load: 96 }
        ],
        links: [
          { from: 'c1', to: 'cal', style: 'cut', label: '35m root canal crammed into 15m' }
        ],
        packets: [
          { from: 'c1', to: 'cal', kind: 'slow', count: 3, speed: 0.42, bounce: true }
        ]
      },
      {
        shortLabel: { en: 'Work Grid', ar: 'ساعات العمل' },
        kind: 'technique',
        title: { en: 'Auto-managed doctor hours, breaks & buffers', ar: 'إدارة تلقائية لساعات عمل الطبيب والاستراحات' },
        body: {
          en: [
            'Each dentist defines their real schedule: e.g. <code>08:00 – 18:00</code> (600 min), midday break, sterilization buffers, and holiday overrides.',
            'The engine subtracts breaks and existing bookings to reveal ONLY genuine open time windows up to 1–4 weeks ahead.'
          ],
          ar: [
            'يحدد كل طبيب ساعات عمله (مثلاً 08:00 – 18:00)، أوقات الاستراحة والتعقيم، والإجازات.',
            'يقوم المحرك بطرح الاستراحات والحجوزات لإظهار الفترات المفتوحة فعلياً فقط حتى شهر قادم.'
          ]
        },
        callout: {
          type: 'tip',
          text: {
            en: 'Formula: Open Windows = Doctor Work Hours − Breaks − Active Booked Ranges.',
            ar: 'المعادلة: الأوقات المتاحة = ساعات العمل − الاستراحات − الحجوزات النشطة.'
          }
        },
        changes: [
          { op: 'add', en: 'doctor_schedules + breaks + overrides', ar: 'جداول الأطباء + الاستراحات' },
          { op: 'mod', en: 'Booking window: 1 to 4 weeks ahead', ar: 'أفق الحجز: من أسبوع إلى شهر' }
        ],
        hud: [
          { label: 'WORK DAY', value: '10h (600m)', level: 'good' },
          { label: 'BUFFERS', value: 'Protected', level: 'good' },
          { label: 'HORIZON', value: '30 days', level: 'good' }
        ],
        nodes: [
          { id: 'rules', type: 'prism', x: 205, y: 245, title: 'Dr. Karim Hours', sub: '08:00–18:00 + Break', color: 'yellow', load: 20 },
          { id: 'gen', type: 'prism', x: 525, y: 245, title: 'Slot Generator', sub: 'Subtracts booked ranges', color: 'blue', load: 26 }
        ],
        links: [
          { from: 'rules', to: 'gen', style: 'solid', label: 'Valid work intervals' }
        ],
        packets: [
          { from: 'rules', to: 'gen', kind: 'req', count: 2, speed: 0.42 }
        ],
        card: {
          x: 545, y: 315, title: 'DR. KARIM DAY',
          rows: [
            { k: 'Work hours', v: '08:00 – 18:00', tone: 'good' },
            { k: 'Break buffer', v: '12:30 – 13:30', tone: 'warn' },
            { k: 'Target load', v: '~50 patients/day', tone: 'good' }
          ]
        }
      },
      {
        shortLabel: { en: 'Durations', ar: 'مدد العلاجات' },
        kind: 'technique',
        title: { en: 'Smart slots adapt to each dental treatment', ar: 'المواعيد تتكيف تلقائياً مع مدة كل علاج' },
        body: {
          en: [
            'The patient picks their service first: <code>Follow-up (10m)</code>, <code>Checkup (15m)</code>, <code>Cleaning (25m)</code>, or <code>Root Canal (30–45m)</code>.',
            'If only a 15-minute gap remains at 10:00, a Checkup sees it — a 30-minute Root Canal does not!'
          ],
          ar: [
            'يختار المريض نوع الخدمة أولاً: متابعة (10د)، فحص عادي (15د)، تنظيف (25د)، أو علاج عصب (30–45د).',
            'إذا بقيت 15 دقيقة فقط الساعة 10:00، تظهر للفحص ولا تظهر لعلاج العصب!'
          ]
        },
        callout: {
          type: 'insight',
          text: {
            en: 'Never trust a duration sent from the browser — the server always reads the official minutes from service_types.',
            ar: 'لا تثق أبداً في المدة المرسلة من المتصفح — الخادم يقرأ المدة الرسمية من جدول service_types دائماً.'
          }
        },
        changes: [
          { op: 'add', en: 'service_types (10m / 15m / 30m / 45m)', ar: 'جدول أنواع العلاجات ومددها' },
          { op: 'mod', en: 'Schedule accuracy jumps to 95%+', ar: 'دقة الجدول اليومي ترتفع لأكثر من 95%' }
        ],
        hud: [
          { label: 'FOLLOW-UP', value: '10 min', level: 'good' },
          { label: 'CHECKUP', value: '15 min', level: 'good' },
          { label: 'ROOT CANAL', value: '30–45 min', level: 'good' }
        ],
        nodes: [
          { id: 'svc', type: 'prism', x: 175, y: 245, title: 'Service Selected', sub: 'Root Canal = 30m', color: 'purple', load: 18 },
          { id: 'gen', type: 'prism', x: 445, y: 245, title: 'Slot Filter', sub: 'gap >= 30 min only', color: 'yellow', load: 24 },
          { id: 'ui', type: 'laptop', x: 700, y: 245, title: 'Clean Slot Picker', sub: '10:30 · 14:00 · 16:15', color: 'green' }
        ],
        links: [
          { from: 'svc', to: 'gen', style: 'solid', label: 'duration = 30m' },
          { from: 'gen', to: 'ui', style: 'solid', label: 'Only 30m+ gaps shown' }
        ],
        packets: [
          { from: 'svc', to: 'gen', kind: 'req', count: 2, speed: 0.44 },
          { from: 'gen', to: 'ui', kind: 'back', count: 2, speed: 0.44 }
        ]
      },
      {
        shortLabel: { en: 'Race Storm', ar: 'تصادم الحجز' },
        kind: 'problem',
        title: { en: 'Danger: 100 patients click 10:00 AM at once!', ar: 'خطر: 100 مريض يضغطون على 10:00 في نفس اللحظة!' },
        body: {
          en: [
            'Suppose Ahmed and Sarah (plus 98 others) open the site and tap <code>10:00 AM</code> in the exact same millisecond.',
            'If your code only runs <code>SELECT count(*)</code> then <code>INSERT</code>, both requests see "free" before either writes — creating a painful double-booking!'
          ],
          ar: [
            'تخيل أن أحمد وسارة (و98 آخرين) ضغطوا حجز الساعة 10:00 في نفس الملي ثانية.',
            'إذا اعتمدت على فحص الواجهة أو SELECT ثم INSERT فقط، يظن الجميع أن الوقت متاح ويحدث حجز مزدوج!'
          ]
        },
        callout: {
          type: 'warn',
          text: {
            en: 'UI availability checks are for human convenience only — NEVER for concurrency safety.',
            ar: 'فحص الواجهة لتجربة المستخدم فقط — وليس أبداً لمنع تداخل المواعيد.'
          }
        },
        changes: [
          { op: 'mod', en: '100 simultaneous POST /book 10:00 hits', ar: '100 طلب متزامن لنفس الموعد 10:00' },
          { op: 'mod', en: 'Naive check fails -> Double-booking!', ar: 'الفحص السطحي يفشل ويقع التداخل!' }
        ],
        hud: [
          { label: 'CONCURRENT', value: '100 users', level: 'warn' },
          { label: 'NAIVE CHECK', value: 'BROKEN', level: 'bad' },
          { label: 'DOUBLE BOOKED', value: 'YES ✕', level: 'bad' }
        ],
        nodes: [
          { id: 'u1', type: 'laptop', x: 145, y: 165, title: 'Ahmed (t=0.001s)', sub: 'Click 10:00 AM', color: 'orange' },
          { id: 'u2', type: 'laptop', x: 145, y: 325, title: 'Sarah + 98 (0.001s)', sub: 'Click 10:00 AM', color: 'red' },
          { id: 'api', type: 'prism', x: 445, y: 245, title: 'Naive API Check', sub: 'Both read "FREE"!', color: 'red', load: 94 },
          { id: 'db', type: 'db', x: 705, y: 245, title: 'Unlocked Table', sub: '2 rows at 10:00!', color: 'red' }
        ],
        links: [
          { from: 'u1', to: 'api', style: 'solid', label: '10:00 AM' },
          { from: 'u2', to: 'api', style: 'cut', label: '10:00 AM' },
          { from: 'api', to: 'db', style: 'cut', label: 'Both INSERT!' }
        ],
        packets: [
          { from: 'u1', to: 'api', kind: 'req', count: 2, speed: 0.5 },
          { from: 'u2', to: 'api', kind: 'slow', count: 3, speed: 0.5 },
          { from: 'api', to: 'db', kind: 'kill', count: 3, speed: 0.48 }
        ]
      },
      {
        shortLabel: { en: 'Atomic Lock', ar: 'القفل الذري' },
        kind: 'technique',
        title: { en: 'PostgreSQL Transaction + EXCLUDE USING gist', ar: 'حل PostgreSQL الذري: EXCLUDE USING gist' },
        body: {
          en: [
            'We add a database-level exclusion lock: <code>EXCLUDE USING gist (doctor_id WITH =, tstzrange(start, end, \'[)\') WITH &&)</code> inside an ACID transaction.',
            'PostgreSQL serializes overlapping ranges in ~2 ms: Ahmed gets <code>201 Confirmed</code>, while Sarah & 98 others bounce cleanly with <code>409 — Try 10:15?</code>'
          ],
          ar: [
            'نضيف قيد منع التداخل مباشرة داخل PostgreSQL عبر <code>btree_gist</code> داخل معاملة ذرية واحدة.',
            'خلال ~2 ملي ثانية: يفوز أحمد بالموعد 10:00، ويُرفض الـ99 الآخرون بأمان مع اقتراح الموعد المتاح التالي (10:15)!'
          ]
        },
        callout: {
          type: 'insight',
          text: {
            en: 'Half-open range [10:00, 10:15) lets the next patient book [10:15, 10:30) cleanly back-to-back, while blocking ANY overlap — even 1 minute!',
            ar: 'المجال نصف المفتوح [10:00, 10:15) يسمح بموعد تالٍ مباشرة عند 10:15، ويمنع أي تداخل ولو بدقيقة واحدة!'
          }
        },
        changes: [
          { op: 'add', en: 'btree_gist EXCLUDE constraint in Postgres', ar: 'قيد btree_gist EXCLUDE داخل Postgres' },
          { op: 'mod', en: '1 Winner committed · 99 cleanly rejected', ar: '1 حجز مؤكد · 99 مرفوض بأمان' }
        ],
        hud: [
          { label: 'WINNERS', value: '1 exact', level: 'good' },
          { label: 'BLOCKED (409)', value: '99 clean', level: 'good' },
          { label: 'OVERLAPS', value: '0 possible', level: 'good' }
        ],
        nodes: [
          { id: 'crowd', type: 'crowd', x: 145, y: 245, title: '100 Simultaneous', sub: 'All click 10:00 AM', color: 'orange' },
          { id: 'db', type: 'db', x: 430, y: 245, title: 'PostgreSQL GiST', sub: 'Atomic Range Lock', color: 'purple' },
          { id: 'win', type: 'laptop', x: 705, y: 160, title: '✓ Ahmed (201)', sub: 'Locked 10:00–10:15', color: 'green' },
          { id: 'rej', type: 'laptop', x: 705, y: 330, title: '× 99 Others (409)', sub: 'Try 10:15 AM?', color: 'red' }
        ],
        links: [
          { from: 'crowd', to: 'db', style: 'solid', label: '100 × TX INSERT' },
          { from: 'db', to: 'win', style: 'beat', label: '1 Committed' },
          { from: 'db', to: 'rej', style: 'cut', label: '99 Excluded (23P01)' }
        ],
        packets: [
          { from: 'crowd', to: 'db', kind: 'req', count: 4, speed: 0.52 },
          { from: 'db', to: 'win', kind: 'back', count: 2, speed: 0.45 },
          { from: 'db', to: 'rej', kind: 'kill', count: 3, speed: 0.48, bounce: true }
        ]
      },
      {
        shortLabel: { en: 'Recap', ar: 'الملخص' },
        kind: 'recap',
        title: { en: 'Conflict-free scheduling, proven at database level', ar: 'مواعيد خالية من التداخل بضمان قاعدة البيانات' },
        body: {
          en: [
            'Cancelled slots (<code>WHERE status NOT IN (\'cancelled\', \'absent\')</code>) instantly re-open for new bookings automatically.',
            'Now that future bookings are bulletproof, let’s handle what happens inside the waiting room today.'
          ],
          ar: [
            'عندما يلغي مريض موعده، يتحرر المجال الزمني فوراً داخل PostgreSQL ليصبح متاحاً تلقائياً لغيره.',
            'الآن وقد ضمنّا المواعيد المستقبلية، ننتقل إلى إدارة طابور الانتظار اليومي.'
          ]
        },
        callout: {
          type: 'next',
          text: {
            en: 'Coming up in Module 03: Why future bookings must stay separate from Today’s Live Queue — and how ETAs update live.',
            ar: 'قادم في الوحدة 03: لماذا نفصل المواعيد المستقبلية عن طابور اليوم وكيف تتحدث أوقات الانتظار لحظياً.'
          }
        },
        changes: [
          { op: 'add', en: 'Zero-Conflict Scheduling Engine Verified', ar: 'تأكيد محرك المواعيد الخالي من التعارض' }
        ],
        hud: [
          { label: 'LOCK SPEED', value: '~2 ms', level: 'good' },
          { label: 'DOUBLE BOOKS', value: '0 / 100', level: 'good' },
          { label: 'AUTO RE-OPEN', value: 'Instant', level: 'good' }
        ],
        nodes: [
          { id: 'sched', type: 'prism', x: 205, y: 245, title: 'Work Hours + Svcs', sub: '10/15/30/45m slots', color: 'yellow', load: 22 },
          { id: 'db', type: 'db', x: 470, y: 245, title: 'PostgreSQL GiST', sub: '0% overlaps ever', color: 'purple' }
        ],
        links: [
          { from: 'sched', to: 'db', style: 'solid', label: 'book_appointment() RPC' }
        ],
        packets: [
          { from: 'sched', to: 'db', kind: 'write', count: 2, speed: 0.42 },
          { from: 'db', to: 'sched', kind: 'back', count: 2, speed: 0.42 }
        ],
        card: {
          x: 560, y: 155, title: '100-USER STRESS TEST',
          rows: [
            { k: 'Requests fired', v: '100 @ 10:00 AM', tone: 'good' },
            { k: 'Confirmed (201)', v: '1 exact winner', tone: 'good' },
            { k: 'Blocked (409)', v: '99 clean retries', tone: 'good' },
            { k: 'Double-bookings', v: '0 guaranteed', tone: 'good' }
          ]
        }
      }
    ]
  },

  /* ========================================================================
     MODULE 3: LIVE WAITING QUEUE & DYNAMIC REAL-TIME SYNC
     ======================================================================== */
  {
    id: 'queue',
    folderCode: '03',
    folderColor: '#cfe3b2',
    folderName: { en: '03. Live Queue & Sync', ar: '03. الطابور والمزامنة' },
    title: { en: 'Live Waiting Queue & Smart Arrival Timing', ar: 'طابور الانتظار الحي وتنظيم حضور المرضى' },
    subtitle: {
      en: 'Separating future bookings from today’s live waiting room, dynamically recalculating ETAs, and pushing scoped updates.',
      ar: 'فصل المواعيد المستقبلية عن طابور اليوم، إعادة حساب وقت الانتظار ديناميكياً، وتنبيه المرضى قبل دورهم.'
    },
    tags: {
      en: [
        { label: '4 min', tone: 'sand' },
        { label: 'Real-Time', tone: 'mint' },
        { label: '6 steps', tone: 'violet' }
      ],
      ar: [
        { label: '4 دقائق', tone: 'sand' },
        { label: 'تحديث لحظي', tone: 'mint' },
        { label: '6 خطوات', tone: 'violet' }
      ]
    },
    learnGoals: {
      en: [
        'Why future appointments must NEVER be mixed with Today’s Live Queue',
        'How the 7-state visit lifecycle tracks exact clinic performance',
        'How a +10m root canal dynamically shifts downstream ETAs automatically',
        'Why scoped Realtime Broadcast hits 6 recipients instead of 100'
      ],
      ar: [
        'لماذا لا يجوز أبداً خلط المواعيد المستقبلية بطابور الانتظار الحي',
        'كيف تتتبع دورة حياة الزيارة كل دقيقة من الوصول حتى المغادرة',
        'كيف يُعاد حساب وقت الانتظار تلقائياً عند تأخر أي استشارة',
        'كيف يقلل البث الموجّه الرسائل إلى 6 مستلمين بدلاً من 100'
      ]
    },
    steps: [
      {
        shortLabel: { en: 'Split Worlds', ar: 'فصل النظامين' },
        kind: 'insight',
        title: { en: 'Future appointments ≠ Today’s Live Queue', ar: 'الموعد المستقبلي ليس جزءاً من طابور الانتظار الحالي' },
        body: {
          en: [
            'A patient booked 12 days from now does NOT belong in today’s real-time stream. Keeping them separate keeps the queue fast, tiny, and noise-free.',
            'Only appointments happening <code>today</code> activate inside the Live Queue Engine.'
          ],
          ar: [
            'المريض الذي حجز بعد أسبوعين لا ينبغي أن يشترك في بث طابور اليوم. فصل النظامين يجعل الأداء فائق السرعة.',
            'فقط مواعيد اليوم تدخل محرك الطابور الحي.'
          ]
        },
        callout: {
          type: 'insight',
          text: {
            en: 'Dimmed future bookings sit quietly on disk; only today’s checked-in patients consume live queue updates.',
            ar: 'الحجوزات المستقبلية تبقى ساكنة في قاعدة البيانات دون استهلاك أي بث لحظي.'
          }
        },
        changes: [
          { op: 'add', en: 'Strict wall: Future Calendar vs Today Queue', ar: 'فصل تام: التقويم المستقبلي مقابل طابور اليوم' }
        ],
        hud: [
          { label: 'FUTURE ROWS', value: 'Idle / Dimmed', level: 'good' },
          { label: 'TODAY QUEUE', value: 'Active Only', level: 'good' }
        ],
        nodes: [
          { id: 'future', type: 'prism', x: 195, y: 245, title: 'Future (Days 2–30)', sub: 'Quiet in Postgres', color: 'slab', dim: true },
          { id: 'today', type: 'prism', x: 545, y: 245, title: 'Today Live Queue', sub: 'Arrived & Waiting', color: 'green', load: 26 }
        ],
        links: [
          { from: 'future', to: 'today', style: 'off', label: 'Enters queue on day of visit' }
        ],
        packets: [
          { from: 'future', to: 'today', kind: 'back', count: 1, speed: 0.3 }
        ]
      },
      {
        shortLabel: { en: 'Lifecycle', ar: 'دورة الزيارة' },
        kind: 'technique',
        title: { en: 'Every visit steps cleanly from Booked to Completed', ar: 'تتبع دقيق لكل مرحلة من الحجز حتى المغادرة' },
        body: {
          en: [
            'Each visit records exact timestamps: <code>booked</code> → <code>arrived</code> → <code>waiting</code> → <code>in_consultation</code> → <code>completed</code> (or <code>absent</code>).',
            'These timestamps power real analytics: actual average root-canal length, true waiting time, and peak crowding hours.'
          ],
          ar: [
            'يسجل النظام توقيت كل مرحلة: محجوز ← وصل ← ينتظر ← داخل الاستشارة ← مكتمل (أو غائب).',
            'هذه التوقيتات تمنح الإدارة متوسط مدة الاستشارة الحقيقي ووقت الانتظار الفعلي.'
          ]
        },
        callout: {
          type: 'tip',
          text: {
            en: 'If someone is marked Absent, they drop from the queue immediately and everyone behind them moves up automatically!',
            ar: 'عند تسجيل غياب مريض، يُزال فوراً من الطابور ويتقدم جميع المنتظرين تلقائياً!'
          }
        },
        changes: [
          { op: 'add', en: 'arrived_at, started_at, completed_at stamps', ar: 'تسجيل توقيت الوصول والدخول والمغادرة' }
        ],
        hud: [
          { label: 'TRACKING', value: 'End-to-End', level: 'good' },
          { label: 'ANALYTICS', value: 'Real Times', level: 'good' }
        ],
        nodes: [
          { id: 's1', type: 'prism', x: 135, y: 245, title: '1. Arrived', sub: 'Reception Check-In', color: 'yellow' },
          { id: 's2', type: 'prism', x: 345, y: 245, title: '2. Waiting', sub: 'Live ETA active', color: 'green' },
          { id: 's3', type: 'prism', x: 555, y: 245, title: '3. In Chair', sub: 'started_at logged', color: 'blue' },
          { id: 's4', type: 'prism', x: 745, y: 245, title: '4. Done', sub: 'completed_at', color: 'purple' }
        ],
        links: [
          { from: 's1', to: 's2', style: 'solid' },
          { from: 's2', to: 's3', style: 'solid' },
          { from: 's3', to: 's4', style: 'solid' }
        ],
        packets: [
          { from: 's1', to: 's2', kind: 'req', count: 1, speed: 0.45 },
          { from: 's2', to: 's3', kind: 'req', count: 1, speed: 0.45 },
          { from: 's3', to: 's4', kind: 'back', count: 1, speed: 0.45 }
        ]
      },
      {
        shortLabel: { en: '+10m Delay', ar: 'تأخر 10 د' },
        kind: 'problem',
        title: { en: 'Real life happens: Root canal runs 10 min long', ar: 'الواقع الطبي: علاج عصب استغرق 10 دقائق إضافية' },
        body: {
          en: [
            'Ahmed’s root canal was planned for <code>30 min</code>, but takes <code>40 min</code>. A static morning schedule is now wrong for every patient behind him.',
            'Without dynamic recalculation, waiting patients grow frustrated and crowd the reception desk.'
          ],
          ar: [
            'علاج عصب أحمد كان مخططاً له 30 دقيقة، لكنه استغرق 40 دقيقة. أي جدول ثابت صباحاً أصبح غير دقيق الآن.',
            'بدون إعادة حساب تلقائية، يبدأ التوتر والأسئلة المتكررة عند الاستقبال.'
          ]
        },
        callout: {
          type: 'warn',
          text: {
            en: 'Never promise a fixed morning wait time — treat every ETA as a live estimate driven by real chair progress.',
            ar: 'لا تثبّت وقت الانتظار صباحاً أبداً — يجب تحديثه باستمرار وفق مدة الاستشارات الحقيقية.'
          }
        },
        changes: [
          { op: 'mod', en: 'Chair #1 overrun: 30m -> 40m (+10m)', ar: 'تأخر الكرسي #1 بمقدار +10 دقائق' }
        ],
        hud: [
          { label: 'CHAIR #1', value: '+10 min', level: 'warn' },
          { label: 'STATIC ETA', value: 'Stale!', level: 'bad' }
        ],
        nodes: [
          { id: 'chair', type: 'prism', x: 185, y: 245, title: '#1 Ahmed (Chair)', sub: '40m vs 30m (+10m)', color: 'red', load: 88 },
          { id: 'p2', type: 'laptop', x: 450, y: 175, title: '#2 Mohamed', sub: 'Next at clinic', color: 'yellow' },
          { id: 'p3', type: 'laptop', x: 450, y: 320, title: '#3 Sara', sub: 'Old ETA: 12m (Wrong!)', color: 'orange' }
        ],
        links: [
          { from: 'chair', to: 'p2', style: 'dashed', label: '+10m ripple' },
          { from: 'chair', to: 'p3', style: 'dashed', label: '+10m ripple' }
        ],
        packets: [
          { from: 'chair', to: 'p2', kind: 'slow', count: 2, speed: 0.38 },
          { from: 'chair', to: 'p3', kind: 'slow', count: 2, speed: 0.38 }
        ]
      },
      {
        shortLabel: { en: 'Dynamic ETA', ar: 'حساب ديناميكي' },
        kind: 'technique',
        title: { en: 'Queue Engine recalculates every ETA automatically', ar: 'المحرك يعيد حساب وقت الانتظار لكل مريض تلقائياً' },
        body: {
          en: [
            'The Live Queue Engine sums remaining chair time + expected durations ahead in line, immediately adjusting Mohamed (<code>~4m</code>), Sara (<code>~22m</code>), and Ali (<code>~35m</code>).',
            'If Dr. Karim finishes early instead, every ETA pulls forward just as smoothly!'
          ],
          ar: [
            'يجمع محرك الطابور الوقت المتبقي للكرسي + مدد المنتظرين قبله، ليحدّث فوراً: محمد (4د)، سارة (22د)، علي (35د).',
            'وإذا أنهى الطبيب مبكراً، يتقلص وقت الانتظار تلقائياً بنفس الدقة!'
          ]
        },
        callout: {
          type: 'insight',
          text: {
            en: 'Rolling actual duration averages also teach the clinic over time if a procedure needs 40m instead of 30m on the calendar.',
            ar: 'المتوسط الفعلي يعلم العيادة بمرور الوقت إن كان العلاج يحتاج 40 دقيقة بدلاً من 30 دقيقة في الجدول.'
          }
        },
        changes: [
          { op: 'mod', en: 'Sara ETA updated live: 12m -> 22m', ar: 'تحديث وقت سارة لحظياً: 12د ← 22د' },
          { op: 'mod', en: 'Ali at home: leave in 15m', ar: 'علي في المنزل: غادر بعد 15د' }
        ],
        hud: [
          { label: '#2 MOHAMED', value: '~4 min', level: 'good' },
          { label: '#3 SARA', value: '~22 min', level: 'warn' },
          { label: '#4 ALI (HOME)', value: '~35 min', level: 'good' }
        ],
        nodes: [
          { id: 'eng', type: 'prism', x: 215, y: 245, title: 'ETA Calculator', sub: 'Actual + Planned', color: 'green', load: 24 },
          { id: 'q', type: 'db', x: 525, y: 245, title: 'Updated Queue State', sub: 'Zero manual math', color: 'purple' }
        ],
        links: [
          { from: 'eng', to: 'q', style: 'solid', label: 'Recalculate ETAs (<5ms)' }
        ],
        packets: [
          { from: 'eng', to: 'q', kind: 'write', count: 2, speed: 0.48 }
        ],
        card: {
          x: 545, y: 318, title: 'LIVE QUEUE BOARD',
          rows: [
            { k: '#2 Mohamed', v: 'Next · ~4 min', tone: 'good' },
            { k: '#3 Sara', v: 'Waiting · ~22 min', tone: 'warn' },
            { k: '#4 Ali', v: 'At Home · ~35 min', tone: 'good' }
          ]
        }
      },
      {
        shortLabel: { en: 'Scoped Push', ar: 'بث موجّه' },
        kind: 'technique',
        title: { en: 'Scoped Realtime Broadcast: 6 recipients, not 100!', ar: 'بث لحظي موجّه: 6 مستلمين فقط بدلاً من 100!' },
        body: {
          en: [
            'Instead of broadcasting every event to all 100 online users, Supabase Broadcast routes tiny delta signals strictly to <code>clinic:{id}:queue</code> (5 staff) + <code>patient:ali</code> (1 target patient).',
            'Ali receives a push alert on his phone right when he should leave home — and Realtime stays at just <code>6.8%</code> of the Free monthly quota!'
          ],
          ar: [
            'بدلاً من إرسال كل حدث لجميع الـ100 متصل، يوجه Supabase Broadcast إشعاراً صغيراً فقط لقناة العيادة (5 موظفين) + المريض المعني (1).',
            'يتلقى علي تنبيهاً في الوقت المثالي للمغادرة، ويبقى استهلاك Realtime عند 6.8% فقط من الحد المجاني!'
          ]
        },
        callout: {
          type: 'tip',
          text: {
            en: 'Supabase counts 1 message per receiving client — scoping from 100 down to 6 saves 94% of your Realtime bill!',
            ar: 'يحسب Supabase رسالة لكل مستقبل — التوجيه إلى 6 بدلاً من 100 يوفر 94% من الرسائل!'
          }
        },
        changes: [
          { op: 'add', en: 'Scoped channels: clinic:{id} & patient:{id}', ar: 'قنوات معزولة للعيادة وللمريض المعني' },
          { op: 'mod', en: 'Recipients per event: 100 -> 6', ar: 'المستلمون لكل حدث: 100 ← 6' }
        ],
        hud: [
          { label: 'RECIPIENTS', value: '6 / event', level: 'good' },
          { label: 'RT MSGS/MO', value: '135k / 2M', level: 'good' },
          { label: 'QUOTA USED', value: '6.8%', level: 'good' }
        ],
        nodes: [
          { id: 'rt', type: 'prism', x: 205, y: 245, title: 'Realtime Broadcast', sub: 'Tiny event signal', color: 'green', load: 18 },
          { id: 'staff', type: 'laptop', x: 545, y: 165, title: '5 Clinic Screens', sub: 'clinic:A:queue', color: 'blue' },
          { id: 'ali', type: 'laptop', x: 545, y: 325, title: 'Ali Phone (1)', sub: 'patient:ali:status', color: 'orange' },
          { id: 'other', type: 'crowd', x: 745, y: 245, title: '99 Other Users', sub: '0 messages sent', color: 'slab', dim: true }
        ],
        links: [
          { from: 'rt', to: 'staff', style: 'beat', label: '5 msgs' },
          { from: 'rt', to: 'ali', style: 'beat', label: '1 msg · Leave now!' },
          { from: 'rt', to: 'other', style: 'off', label: 'Not subscribed' }
        ],
        packets: [
          { from: 'rt', to: 'staff', kind: 'back', count: 2, speed: 0.48 },
          { from: 'rt', to: 'ali', kind: 'back', count: 2, speed: 0.48 }
        ]
      },
      {
        shortLabel: { en: 'Recap', ar: 'الملخص' },
        kind: 'recap',
        title: { en: 'Calm waiting room, live ETAs, zero polling', ar: 'قاعة انتظار هادئة، أوقات دقيقة، وصفر Polling' },
        body: {
          en: [
            'By separating future bookings from today’s live queue and pushing tiny scoped Broadcast updates, everyone sees the truth in real time without draining bandwidth.',
            'Next: solving Dentist Problem #2 — instant patient profiles and clinical memory!'
          ],
          ar: [
            'بفصل الطابور الحي عن الحجوزات المستقبلية واستخدام البث الموجّه، تبقى كل الشاشات محدثة بأقل استهلاك ممكن.',
            'الآن ننتقل لحل المشكلة الرئيسية الثانية: ملف المريض الفوري وذاكرة آخر 3 زيارات!'
          ]
        },
        callout: {
          type: 'next',
          text: {
            en: 'Coming up in Module 04: How the dentist sees "what the patient has & what we did last time" in <100 ms while cutting DB rows by 85%.',
            ar: 'قادم في الوحدة 04: كيف يرى الطبيب حالة المريض وآخر علاج في أقل من 100ms مع تقليل قاعدة البيانات بنسبة 85%.'
          }
        },
        changes: [
          { op: 'add', en: 'Live Queue & Scoped Sync Complete', ar: 'اكتمال محرك الطابور والمزامنة اللحظية' }
        ],
        hud: [
          { label: 'WAIT ROOM', value: 'Calm', level: 'good' },
          { label: 'POLLING', value: '0 req/s', level: 'good' },
          { label: 'RT QUOTA', value: '6.8% Heavy', level: 'good' }
        ],
        nodes: [
          { id: 'desk', type: 'prism', x: 165, y: 245, title: 'Check-In Desk', sub: 'Today only', color: 'green', load: 25 },
          { id: 'rt', type: 'prism', x: 435, y: 245, title: 'Queue + Broadcast', sub: 'Dynamic ETA', color: 'green', load: 22 },
          { id: 'all', type: 'crowd', x: 700, y: 245, title: 'Doc + Desk + Patient', sub: 'Synced <300ms', color: 'blue' }
        ],
        links: [
          { from: 'desk', to: 'rt', style: 'solid', label: 'Visit event' },
          { from: 'rt', to: 'all', style: 'beat', label: 'Scoped delta push' }
        ],
        packets: [
          { from: 'desk', to: 'rt', kind: 'req', count: 2, speed: 0.45 },
          { from: 'rt', to: 'all', kind: 'back', count: 2, speed: 0.48 }
        ]
      }
    ]
  },

  /* ========================================================================
     MODULE 4: PATIENT PROFILE & LAST-3-VISITS CLINICAL MEMORY
     ======================================================================== */
  {
    id: 'profile',
    folderCode: '04',
    folderColor: '#dfebf9',
    folderName: { en: '04. Patient Memory', ar: '04. ملف المريض' },
    title: { en: 'Instant Chair Profile & Keep-Last-3 Retention', ar: 'ملف المريض الفوري وسياسة آخر 3 زيارات' },
    subtitle: {
      en: 'Answering "What does this patient have, and what did we do last time?" in <100 ms while cutting old rows by 85%.',
      ar: 'الإجابة في أقل من 100ms عن حالة المريض وما تم عمله آخر مرة مع تقليص السجلات القديمة بنسبة 85%.'
    },
    tags: {
      en: [
        { label: '5 min', tone: 'sand' },
        { label: 'Core Problem #2', tone: 'mint' },
        { label: '6 steps', tone: 'violet' }
      ],
      ar: [
        { label: '5 دقائق', tone: 'sand' },
        { label: 'المشكلة الرئيسية #2', tone: 'mint' },
        { label: '6 خطوات', tone: 'violet' }
      ]
    },
    learnGoals: {
      en: [
        'How one-time patient registration eliminates repetitive booking forms',
        'How the 2-second Dentist Chair View surfaces allergies & last 3 treatments',
        'How idempotent lifetime counters preserve attendance history in 20 bytes',
        'How Keep-Last-3 pruning cuts DB rows by 85% (+ legal cold-archive safety)'
      ],
      ar: [
        'كيف يمنع التسجيل لمرة واحدة إعادة كتابة بيانات المريض عند كل حجز',
        'كيف تعرض شاشة الطبيب الحساسية وآخر 3 علاجات في ثانيتين',
        'كيف تحفظ العدادات الذرية تاريخ الحضور والغياب في 20 بايت فقط',
        'كيف تقلص سياسة آخر 3 زيارات حجم القاعدة بنسبة 85% مع تنبيه الأرشفة القانونية'
      ]
    },
    steps: [
      {
        shortLabel: { en: 'Blank Chair', ar: 'غياب السجل' },
        kind: 'problem',
        title: { en: 'The dentist has no fast view of past dental work', ar: 'الطبيب لا يرى بسرعة ماذا يعاني المريض وماذا عالج آخر مرة' },
        body: {
          en: [
            'When a returning patient sits in the chair, the dentist needs two answers immediately: 1) Any medical/allergy risks? 2) What tooth and procedure did we treat last visit?',
            'Meanwhile, patients hate re-typing their name and phone number every time they book.'
          ],
          ar: [
            'عندما يجلس المريض على الكرسي، يحتاج الطبيب إجابتين فوراً: 1) هل لديه حساسية أو أمراض مزمنة؟ 2) أي سن عالجناه في الزيارة الماضية؟',
            'كما ينزعج المرضى من إعادة كتابة الاسم والهاتف في كل حجز.'
          ]
        },
        callout: {
          type: 'warn',
          text: {
            en: 'Missing an allergy warning or forgetting a half-finished root canal slows down care and risks patient safety.',
            ar: 'نسيان تنبيه حساسية أو تفاصيل جلسة سابقة يبطئ العلاج ويؤثر على جودة الرعاية الطبية.'
          }
        },
        changes: [
          { op: 'mod', en: 'Context lookup: slow manual questioning', ar: 'البحث عن التاريخ: يدوي وبطيء' }
        ],
        hud: [
          { label: 'RECALL TIME', value: '5+ min', level: 'bad' },
          { label: 'ALLERGY FLAG', value: 'Hidden', level: 'bad' }
        ],
        nodes: [
          { id: 'doc', type: 'laptop', x: 205, y: 245, title: 'Dentist Chair', sub: '"What did we do last time?"', color: 'red' },
          { id: 'paper', type: 'prism', x: 545, y: 245, title: 'Scattered Notes', sub: 'Unindexed history', color: 'red', load: 90 }
        ],
        links: [
          { from: 'doc', to: 'paper', style: 'cut', label: 'Slow manual search' }
        ],
        packets: [
          { from: 'doc', to: 'paper', kind: 'slow', count: 2, speed: 0.35, bounce: true }
        ]
      },
      {
        shortLabel: { en: 'One Profile', ar: 'ملف دائم' },
        kind: 'technique',
        title: { en: 'Register once — permanent Patient Profile linked to Auth', ar: 'تسجيل لمرة واحدة — ملف مريض دائم مرتبط بحسابه' },
        body: {
          en: [
            'Each patient gets one clean record in <code>patients</code> linked to their login account. Returning patients never re-type name or phone — booking takes 2 taps.',
            'Private clinical fields (diagnoses, treatment notes) are locked by RLS so only authorized dentists can edit them.'
          ],
          ar: [
            'يحصل كل مريض على ملف واحد دائم في جدول <code>patients</code> مرتبط بحسابه، فلا يعيد كتابة بياناته أبداً.',
            'الملاحظات الطبية محمية بصلاحيات RLS فلا يعدلها إلا الطبيب المخوّل فقط.'
          ]
        },
        callout: {
          type: 'tip',
          text: {
            en: 'Returning patients reuse their existing profile row — preventing duplicate accounts and keeping database growth much smaller!',
            ar: 'استخدام نفس ملف المريض عند عودته يمنع تكرار السجلات ويحافظ على صغر قاعدة البيانات!'
          }
        },
        changes: [
          { op: 'add', en: 'patients profile linked to auth_user_id', ar: 'ربط ملف المريض بحساب الدخول الدائم' }
        ],
        hud: [
          { label: 'BOOKING FORM', value: '2 Taps', level: 'good' },
          { label: 'PRIVACY', value: 'RLS Locked', level: 'good' }
        ],
        nodes: [
          { id: 'pt', type: 'laptop', x: 175, y: 245, title: 'Ahmed Account', sub: 'Registers once', color: 'orange' },
          { id: 'auth', type: 'prism', x: 435, y: 245, title: 'Supabase Auth', sub: 'JWT role + clinic_id', color: 'blue', load: 16 },
          { id: 'db', type: 'db', x: 695, y: 245, title: 'patients Table', sub: '1 clean profile row', color: 'purple' }
        ],
        links: [
          { from: 'pt', to: 'auth', style: 'solid', label: 'Login once' },
          { from: 'auth', to: 'db', style: 'solid', label: 'Reuse patient_id' }
        ],
        packets: [
          { from: 'pt', to: 'auth', kind: 'req', count: 2, speed: 0.45 },
          { from: 'auth', to: 'db', kind: 'back', count: 2, speed: 0.45 }
        ]
      },
      {
        shortLabel: { en: 'Chair View', ar: 'شاشة الطبيب' },
        kind: 'technique',
        title: { en: 'The 2-Second Dentist Chair View (Alerts + Last 3 Visits)', ar: 'شاشة الكرسي في ثانيتين: التنبيهات + آخر 3 زيارات' },
        body: {
          en: [
            'When Ahmed enters the room, one indexed query loads: 1) Red Medical Alerts banner, 2) Lifetime reliability chips, 3) <code>Last 3 Completed Visits</code> (tooth, diagnosis, treatment), and 4) Future bookings.',
            'Because hot history is strictly capped at 3 rows per patient, the chair screen opens in <code>&lt; 100 ms</code> forever!'
          ],
          ar: [
            'عند دخول أحمد، يجلب استعلام واحد مفهرس: شريط الحساسية الأحمر، عدادات الحضور، آخر 3 زيارات مكتملة (السن والتشخيص والعلاج)، والحجوزات القادمة.',
            'ولأن السجل الساخن محدود بآخر 3 صفوف فقط، تفتح الشاشة في أقل من 100ms دائماً!'
          ]
        },
        callout: {
          type: 'insight',
          text: {
            en: 'Loading summary + Last 3 visits first instead of 50 ancient rows keeps both the dentist’s mind and PostgreSQL lightning fast.',
            ar: 'عرض آخر 3 زيارات فقط يريح عين الطبيب ويجعل استعلام قاعدة البيانات لحظياً.'
          }
        },
        changes: [
          { op: 'add', en: 'Chair View: Alerts + Last 3 + Future slots', ar: 'شاشة الطبيب: تنبيهات + آخر 3 + القادم' },
          { op: 'mod', en: 'Query time locked at < 100 ms (O(1))', ar: 'زمن التحميل ثابت أقل من 100ms' }
        ],
        hud: [
          { label: 'CHAIR LOAD', value: '< 100 ms', level: 'good' },
          { label: 'HOT ROWS', value: 'Max 3 / pt', level: 'good' },
          { label: 'MEDICAL ALERT', value: 'Top Banner', level: 'good' }
        ],
        nodes: [
          { id: 'doc', type: 'laptop', x: 185, y: 245, title: 'Dr. Karim Screen', sub: 'Instant full context', color: 'blue' },
          { id: 'db', type: 'db', x: 465, y: 245, title: 'Indexed Hot Tables', sub: 'patients + last 3', color: 'purple' }
        ],
        links: [
          { from: 'doc', to: 'db', style: 'solid', label: '1 indexed query' }
        ],
        packets: [
          { from: 'doc', to: 'db', kind: 'req', count: 1, speed: 0.48 },
          { from: 'db', to: 'doc', kind: 'back', count: 2, speed: 0.52 }
        ],
        card: {
          x: 550, y: 145, title: 'AHMED · CHAIR CARD',
          rows: [
            { k: '⚠ Allergy', v: 'Penicillin', tone: 'bad' },
            { k: 'Visit #20', v: 'Tooth #16 Root Canal', tone: 'good' },
            { k: 'Visit #19', v: 'Deep Scaling', tone: 'good' },
            { k: 'Visit #18', v: 'Checkup', tone: 'good' }
          ]
        }
      },
      {
        shortLabel: { en: 'Counters', ar: 'العدادات الذرية' },
        kind: 'insight',
        title: { en: 'Lifetime attendance counters in just 20 bytes', ar: 'عدادات الحضور والغياب مدى الحياة في 20 بايت فقط' },
        body: {
          en: [
            'Instead of counting hundreds of old rows on every click, <code>patients</code> stores 5 integer columns: <code>total_bookings</code>, <code>attended_count</code>, <code>consulted_count</code>, <code>absent_count</code>, <code>cancelled_count</code>.',
            'An idempotent trigger (<code>stats_finalized = TRUE</code>) guarantees every finished visit is counted strictly ONCE — and never decremented when old visits are pruned!'
          ],
          ar: [
            'بدلاً من عدّ مئات الصفوف القديمة كل مرة، يحفظ جدول المرضى 5 أعمدة رقمية (الحجوزات، الحضور، الاستشارات، الغياب، الإلغاء).',
            'مُشغّل ذري مع حقل <code>stats_finalized</code> يمنع الاحتساب المزدوج ولا ينقص العداد أبداً عند تنظيف المواعيد القديمة!'
          ]
        },
        callout: {
          type: 'tip',
          text: {
            en: 'For 10,000 patients, all 5 lifetime counters combined take only ~200 KB total — smaller than one phone photo!',
            ar: 'لـ 10,000 مريض، كل هذه العدادات مجتمعة تستهلك ~200 كيلوبايت فقط — أقل من صورة هاتف واحدة!'
          }
        },
        changes: [
          { op: 'add', en: '5 atomic INTEGER counters + stats_finalized', ar: '5 عدادات رقمية ذرية تمنع التكرار' }
        ],
        hud: [
          { label: 'COUNTER SIZE', value: '20 B / pt', level: 'good' },
          { label: '10K PATIENTS', value: '~200 KB', level: 'good' },
          { label: 'DOUBLE COUNT', value: 'Blocked', level: 'good' }
        ],
        nodes: [
          { id: 'done', type: 'prism', x: 185, y: 245, title: 'Visit #21 Finished', sub: 'status = completed', color: 'green', load: 20 },
          { id: 'trg', type: 'prism', x: 445, y: 245, title: 'Idempotent Trigger', sub: 'stats_finalized=true', color: 'yellow', load: 14 },
          { id: 'db', type: 'db', x: 700, y: 245, title: 'patients Counters', sub: 'Attended: 15 -> 16', color: 'purple' }
        ],
        links: [
          { from: 'done', to: 'trg', style: 'solid', label: 'Terminal transition' },
          { from: 'trg', to: 'db', style: 'solid', label: 'UPDATE +1 once' }
        ],
        packets: [
          { from: 'done', to: 'trg', kind: 'req', count: 1, speed: 0.45 },
          { from: 'trg', to: 'db', kind: 'write', count: 2, speed: 0.45 }
        ]
      },
      {
        shortLabel: { en: 'Keep Last 3', ar: 'آخر 3 فقط' },
        kind: 'technique',
        title: { en: 'Atomic Keep-Last-3 pruning saves 85% of old rows', ar: 'تنظيف ما قبل آخر 3 زيارات يوفر 85% من السجلات' },
        body: {
          en: [
            'A nightly <code>pg_cron</code> job ranks each patient’s completed consultations with <code>ROW_NUMBER() OVER (PARTITION BY patient_id ORDER BY start_time DESC)</code> inside one Transaction.',
            'Rows ranked <code>#1–#3</code> and ALL future appointments stay untouched; older rows <code>#4+</code> are pruned — cutting <code>200,000</code> rows down to <code>30,000</code> (~870 MB saved at 10k patients × 20 visits)!'
          ],
          ar: [
            'مهمة ليلية عبر <code>pg_cron</code> ترتب الزيارات المكتملة بـ <code>ROW_NUMBER()</code> داخل معاملة ذرية واحدة.',
            'تُحفظ آخر 3 زيارات + كل المواعيد المستقبلية، وتُزال الصفوف الأقدم — مما يقلص 200,000 صف إلى 30,000 (توفير 85% / ~870 MB)!'
          ]
        },
        callout: {
          type: 'insight',
          text: {
            en: 'Delete consultations first, then linked completed appointments inside ONE Transaction — never touch future appointments!',
            ar: 'احذف الاستشارات القديمة أولاً ثم المواعيد المكتملة المرتبطة بها داخل معاملة واحدة — ولا تلمس المواعيد المستقبلية أبداً!'
          }
        },
        changes: [
          { op: 'add', en: 'Nightly pg_cron ROW_NUMBER() > 3 job', ar: 'مهمة تنظيف ليلية ذرية لآخر 3 زيارات' },
          { op: 'mod', en: 'Active historical rows: -85% (~870 MB saved)', ar: 'تقليل الصفوف النشطة: -85% (~870 MB)' }
        ],
        hud: [
          { label: 'OLD ROWS', value: '-85% cut', level: 'good' },
          { label: 'SPACE SAVED', value: '~870 MB', level: 'good' },
          { label: 'FUTURE SLOTS', value: '100% Safe', level: 'good' }
        ],
        nodes: [
          { id: 'cron', type: 'prism', x: 165, y: 245, title: 'pg_cron (02:00)', sub: 'ROW_NUMBER() > 3', color: 'yellow', load: 15 },
          { id: 'hot', type: 'db', x: 445, y: 175, title: 'Hot Tables (Keep)', sub: 'Last 3 + All Future', color: 'green' },
          { id: 'old', type: 'prism', x: 445, y: 325, title: 'Rank #4+ (Pruned)', sub: '85% rows removed', color: 'red', dim: true }
        ],
        links: [
          { from: 'cron', to: 'hot', style: 'beat', label: 'Keep #1, #2, #3' },
          { from: 'cron', to: 'old', style: 'cut', label: 'TX Prune #4+' }
        ],
        packets: [
          { from: 'cron', to: 'hot', kind: 'back', count: 2, speed: 0.42 },
          { from: 'cron', to: 'old', kind: 'kill', count: 2, speed: 0.42 }
        ],
        card: {
          x: 560, y: 165, title: '10K PTS × 20 VISITS',
          rows: [
            { k: 'Before', v: '200,000 rows', tone: 'warn' },
            { k: 'After (Last 3)', v: '30,000 rows', tone: 'good' },
            { k: 'Reduction', v: '85% lighter', tone: 'good' },
            { k: 'Est. Saved', v: '~870 MB', tone: 'good' }
          ]
        }
      },
      {
        shortLabel: { en: 'Compliance', ar: 'الأرشفة والأمان' },
        kind: 'recap',
        title: { en: 'Critical rule: Cold Archive option for medical law', ar: 'تنبيه طبي مهم: خيار الأرشيف البارد للامتثال القانوني' },
        body: {
          en: [
            'Because dental records are legal health documents, our schema includes a clinic-level <code>retention_mode</code> switch: <code>hard_delete_old</code> (pilot choice) OR <code>archive_then_prune</code> (copies #4+ to encrypted Cold Archive before pruning hot DB).',
            'Always verify Algerian healthcare retention laws before enabling permanent deletion in live clinics!'
          ],
          ar: [
            'بما أن سجلات الأسنان وثائق طبية، يدعم تصميمنا وضعين: الحذف النهائي للأقدم (للتجربة) أو الأرشفة الباردة المشفرة قبل الحذف من الجداول النشطة (الموصى به إنتاجياً).',
            'تحقق دائماً من قوانين حفظ السجلات الطبية في الجزائر قبل تفعيل الحذف التلقائي في عيادة حقيقية!'
          ]
        },
        callout: {
          type: 'warn',
          text: {
            en: 'Cold Archive delivers the EXACT SAME 85% hot PostgreSQL speedup without ever losing legally required clinical history.',
            ar: 'الأرشفة الباردة تمنحك نفس توفير الـ85% في قاعدة البيانات النشطة دون خسارة أي سجل طبي قانونياً.'
          }
        },
        changes: [
          { op: 'add', en: 'retention_mode toggle + Cold Archive safety', ar: 'خيار التبديل بين الحذف والأرشفة الباردة المشفرة' }
        ],
        hud: [
          { label: 'HOT DB', value: '85% Leaner', level: 'good' },
          { label: 'LEGAL MODE', value: 'Configurable', level: 'good' },
          { label: 'STATS', value: 'Permanent', level: 'good' }
        ],
        nodes: [
          { id: 'hot', type: 'db', x: 195, y: 245, title: 'Hot PostgreSQL', sub: 'Last 3 + Counters', color: 'green' },
          { id: 'tx', type: 'prism', x: 455, y: 245, title: 'Retention Policy', sub: 'archive_then_prune', color: 'yellow', load: 16 },
          { id: 'arc', type: 'db', x: 705, y: 245, title: 'Encrypted Archive', sub: 'Optional legal vault', color: 'purple' }
        ],
        links: [
          { from: 'hot', to: 'tx', style: 'solid', label: 'Visit #4+' },
          { from: 'tx', to: 'arc', style: 'dashed', label: 'Cold encrypted copy' }
        ],
        packets: [
          { from: 'hot', to: 'tx', kind: 'write', count: 1, speed: 0.4 },
          { from: 'tx', to: 'arc', kind: 'back', count: 1, speed: 0.36 }
        ]
      }
    ]
  },

  /* ========================================================================
     MODULE 5: HIGH-PERFORMANCE SYNC, MULTI-TENANT RLS & CAPACITY SCALING
     ======================================================================== */
  {
    id: 'scale',
    folderCode: '05',
    folderColor: '#e7ddf5',
    folderName: { en: '05. Sync & SaaS Scale', ar: '05. الأداء والتوسع' },
    title: { en: 'Performance Shield, Multi-Tenant RLS & Capacity', ar: 'درع الأداء، عزل العيادات، ومحاكاة التحمّل' },
    subtitle: {
      en: 'Taming 5x human-click bursts, isolating 100+ clinics in one PostgreSQL DB, and mapping Free → Pro ($25/mo).',
      ar: 'كبح ضغط الاستخدام البشري 5x، عزل مئات العيادات بـ RLS، وخطة الانتقال من Free إلى Pro.'
    },
    tags: {
      en: [
        { label: '5 min', tone: 'sand' },
        { label: 'High Performance', tone: 'mint' },
        { label: '6 steps', tone: 'violet' }
      ],
      ar: [
        { label: '5 دقائق', tone: 'sand' },
        { label: 'أداء عالٍ', tone: 'mint' },
        { label: '6 خطوات', tone: 'violet' }
      ]
    },
    learnGoals: {
      en: [
        'How TanStack Query Cache + 400ms Debounce cut human-click noise by ~70%',
        'Why leaving 5 clinic screens open 24h costs ZERO polling requests',
        'How clinic_id + PostgreSQL RLS isolates Clinic A, B, C cleanly',
        'Exact Python Heavy (3x) capacity vs Supabase Free & Pro ($25/mo)'
      ],
      ar: [
        'كيف يقلص الكاش والـ Debounce ضغط النقرات البشرية بنسبة 70%',
        'لماذا لا يستهلك إبقاء لوحة العيادة مفتوحة 24 ساعة أي Polling',
        'كيف يعزل clinic_id + RLS بيانات كل عيادة تماماً عن غيرها',
        'أرقام محاكاة Python للعمل الكثيف (3x) وخطة الترقية إلى Pro'
      ]
    },
    steps: [
      {
        shortLabel: { en: '5x Clicks', ar: 'ضغط 5x' },
        kind: 'problem',
        title: { en: 'Real humans click, switch tabs & type constantly', ar: 'الاستخدام البشري المتكرر قد يضاعف الطلبات 5 مرات' },
        body: {
          en: [
            'Baseline logic is <code>1,680 actions/day</code>, but real staff switch tabs 20 times/hour, type <code>A-h-m-e-d</code> (5 queries!), and refresh screens.',
            'An unoptimized app multiplies backend load by <code>5x</code> (<code>252,000 ops/mo</code>) and wastes Bandwidth needlessly.'
          ],
          ar: [
            'العمليات الأساسية 1,680 يومياً، لكن الموظفين يتنقلون بين الصفحات ويكتبون حرفاً بحرف في البحث ويحدّثون الشاشة باستمرار.',
            'بدون تحسين، يقفز الاستهلاك إلى 5 أضعاف (252,000 عملية شهرياً) ويستنزف الـ Bandwidth.'
          ]
        },
        callout: {
          type: 'warn',
          text: {
            en: 'Don’t just buy a bigger server — stop human UI habits from firing redundant database queries!',
            ar: 'الحل ليس زيادة حجم الخادم فقط — بل منع كل حركة بشرية من إرسال طلب غير ضروري لقاعدة البيانات!'
          }
        },
        changes: [
          { op: 'mod', en: 'Unoptimized human noise: 5x traffic spike', ar: 'تطبيق غير محسّن: تضخم الطلبات 5x' }
        ],
        hud: [
          { label: 'RAW CLICKS', value: '5.0x noise', level: 'bad' },
          { label: 'OPS / MONTH', value: '252,000', level: 'warn' }
        ],
        nodes: [
          { id: 'staff', type: 'crowd', x: 175, y: 245, title: 'Humans Clicking', sub: 'Tabs + Typing + F5', color: 'orange' },
          { id: 'db', type: 'db', x: 545, y: 245, title: 'Uncached API / DB', sub: 'Hammered 5x!', color: 'red' }
        ],
        links: [
          { from: 'staff', to: 'db', style: 'cut', label: '5 queries just to type "Ahmed"!' }
        ],
        packets: [
          { from: 'staff', to: 'db', kind: 'slow', count: 5, speed: 0.56 }
        ]
      },
      {
        shortLabel: { en: 'Cache Shield', ar: 'درع الكاش' },
        kind: 'technique',
        title: { en: 'TanStack Query Cache + 400ms Debounce + Paging', ar: 'درع الكاش + تأخير البحث 400ms + الترقيم' },
        body: {
          en: [
            'Adding a 4-layer client shield — <code>TanStack Query Cache</code>, <code>400ms search debounce</code>, <code>cursor pagination</code>, and <code>lazy medical details</code> — intercepts ~70% of reads before they ever touch the network!',
            'Traffic drops from <code>5x</code> down to a calm <code>1.2x – 1.5x</code> while UI tab switches feel instantaneous (<code>0 ms</code>).'
          ],
          ar: [
            'إضافة 4 طبقات حماية في الواجهة (كاش React Query + Debounce 400ms + Cursor Pagination + تحميل كسول) تمنع ~70% من الطلبات المتكررة.',
            'ينخفض الضغط من 5x إلى 1.2x–1.5x مع سرعة فورية (0ms) عند التنقل بين الصفحات!'
          ]
        },
        callout: {
          type: 'insight',
          text: {
            en: 'Typing "Ahmed" now fires 1 query instead of 5, and switching back to Today’s Schedule hits local RAM cache at 0 ms.',
            ar: 'كتابة "أحمد" ترسل استعلاماً واحداً بدلاً من 5، والعودة لجدول اليوم تقرأ من الكاش في 0ms.'
          }
        },
        changes: [
          { op: 'add', en: 'TanStack Query + 400ms Debounce + Paging', ar: 'تفعيل الكاش وتأخير البحث والترقيم' },
          { op: 'mod', en: 'Backend traffic cut: 5.0x -> 1.2x–1.5x', ar: 'انخفاض ضغط الخادم: 5x ← 1.2x–1.5x' }
        ],
        hud: [
          { label: 'CACHE HITS', value: '~70% RAM', level: 'good' },
          { label: 'MULTIPLIER', value: '1.2x–1.5x', level: 'good' },
          { label: 'TAB SWITCH', value: '0 ms', level: 'good' }
        ],
        nodes: [
          { id: 'staff', type: 'crowd', x: 145, y: 245, title: 'Humans Clicking', sub: 'Same busy habits', color: 'orange' },
          { id: 'shield', type: 'prism', x: 430, y: 245, title: 'Client Cache Shield', sub: 'Query + 400ms Debounce', color: 'green', load: 22 },
          { id: 'db', type: 'db', x: 705, y: 245, title: 'Calm PostgreSQL', sub: 'Only misses reach DB', color: 'purple' }
        ],
        links: [
          { from: 'staff', to: 'shield', style: 'solid', label: 'Instant cache hits' },
          { from: 'shield', to: 'db', style: 'dashed', label: '70% fewer calls' }
        ],
        packets: [
          { from: 'staff', to: 'shield', kind: 'req', count: 3, speed: 0.45 },
          { from: 'shield', to: 'staff', kind: 'back', count: 3, speed: 0.5 },
          { from: 'shield', to: 'db', kind: 'write', count: 1, speed: 0.35 }
        ]
      },
      {
        shortLabel: { en: '24h Idle WS', ar: 'مفتوح 24 ساعة' },
        kind: 'insight',
        title: { en: 'Open 24 hours ≠ sending requests every second', ar: 'بقاء اللوحة مفتوحة 24 ساعة لا يعني استنزاف الطلبات' },
        body: {
          en: [
            'Leaving 5 clinic screens open 24 hours uses a single quiet <code>WebSocket</code> connection — consuming <code>0</code> API requests while idle.',
            'If clinic Wi-Fi drops, <code>Exponential Backoff</code> (1s → 2s → 4s → 8s) reconnects gently without hammering the server.'
          ],
          ar: [
            'بقاء 5 شاشات مفتوحة 24 ساعة يبقي اتصال WebSocket هادئاً دون أي طلبات متكررة في الخلفية.',
            'وعند انقطاع الإنترنت، يعيد النظام الاتصال بتدرج زمني ذكي (Exponential Backoff) دون إغراق الخادم.'
          ]
        },
        callout: {
          type: 'tip',
          text: {
            en: '5 staff + 100 online patients = 105 concurrent connections — comfortably under Supabase Free’s 200 connection cap (52.5%).',
            ar: '5 موظفين + 100 مريض متصل = 105 اتصالات متزامنة فقط من أصل حد 200 في الخطة المجانية (52.5%).'
          }
        },
        changes: [
          { op: 'add', en: 'Idle WebSocket + Exponential Backoff', ar: 'WebSocket هادئ + إعادة اتصال متدرجة' }
        ],
        hud: [
          { label: 'OPEN 24H POLL', value: '0 req/s', level: 'good' },
          { label: 'CONNECTIONS', value: '105 / 200', level: 'good' },
          { label: 'HEADROOM', value: '95 free', level: 'good' }
        ],
        nodes: [
          { id: 'desk', type: 'laptop', x: 165, y: 175, title: '5 Staff (24h open)', sub: '5 WebSockets', color: 'blue' },
          { id: 'pts', type: 'crowd', x: 165, y: 320, title: '100 Online Patients', sub: '100 WebSockets', color: 'orange' },
          { id: 'rt', type: 'prism', x: 525, y: 245, title: 'Supabase Realtime', sub: '105 / 200 Active', color: 'green', load: 52 }
        ],
        links: [
          { from: 'desk', to: 'rt', style: 'beat', label: 'Quiet keep-alive' },
          { from: 'pts', to: 'rt', style: 'beat', label: 'Quiet keep-alive' }
        ],
        packets: [
          { from: 'rt', to: 'desk', kind: 'back', count: 1, speed: 0.3 },
          { from: 'rt', to: 'pts', kind: 'back', count: 1, speed: 0.3 }
        ]
      },
      {
        shortLabel: { en: 'Multi-Tenant', ar: 'عزل العيادات' },
        kind: 'technique',
        title: { en: 'One PostgreSQL DB, zero cross-clinic leaks (RLS)', ar: 'قاعدة بيانات واحدة وعزل تام لكل عيادة بـ RLS' },
        body: {
          en: [
            'Every table carries <code>clinic_id</code> and enforces PostgreSQL <code>Row Level Security</code>. Clinic A is 100% blind to Clinic B’s doctors, schedules, and patient charts.',
            'Even better: any massive clinic can later be exported by <code>WHERE clinic_id = X</code> to its own dedicated database without rewriting the app!'
          ],
          ar: [
            'كل جدول يحتوي على <code>clinic_id</code> مع تفعيل سياسات RLS داخل نواة PostgreSQL: عيادة A لا ترى أي سجل من عيادة B.',
            'وإذا كبرت عيادة ضخمة لاحقاً، يمكن نقلها لقاعدة بيانات مستقلة دون إعادة كتابة التطبيق!'
          ]
        },
        callout: {
          type: 'insight',
          text: {
            en: 'Wrap JWT claims in (SELECT ...) inside RLS policies and lead composite indexes with clinic_id so isolation stays blazing fast.',
            ar: 'ضع فحص الـ JWT داخل (SELECT ...) واجعل clinic_id أول عمود في الفهارس للحفاظ على أقصى سرعة.'
          }
        },
        changes: [
          { op: 'add', en: 'clinic_id + RLS InitPlan policies', ar: 'عزل تام عبر clinic_id وسياسات RLS' }
        ],
        hud: [
          { label: 'CROSS LEAK', value: '0% RLS', level: 'good' },
          { label: 'PORTABLE', value: 'Yes', level: 'good' },
          { label: '100 CLINICS', value: '150k/mo', level: 'good' }
        ],
        nodes: [
          { id: 'cA', type: 'prism', x: 155, y: 150, title: 'Clinic A (Pilot)', sub: 'clinic_id = aaa', color: 'green', load: 24 },
          { id: 'cB', type: 'prism', x: 155, y: 255, title: 'Clinic B', sub: 'clinic_id = bbb', color: 'blue', load: 20 },
          { id: 'cC', type: 'prism', x: 155, y: 360, title: 'Clinic C..100', sub: 'clinic_id = ccc', color: 'orange', load: 28 },
          { id: 'rls', type: 'db', x: 525, y: 255, title: 'PostgreSQL + RLS', sub: 'Strict Tenant Vaults', color: 'purple' }
        ],
        links: [
          { from: 'cA', to: 'rls', style: 'solid', label: 'Own rows only' },
          { from: 'cB', to: 'rls', style: 'solid', label: 'Own rows only' },
          { from: 'cC', to: 'rls', style: 'solid', label: 'Own rows only' }
        ],
        packets: [
          { from: 'cA', to: 'rls', kind: 'req', count: 1, speed: 0.42 },
          { from: 'cB', to: 'rls', kind: 'req', count: 1, speed: 0.42 },
          { from: 'cC', to: 'rls', kind: 'req', count: 1, speed: 0.42 }
        ]
      },
      {
        shortLabel: { en: 'Python Math', ar: 'محاكاة Python' },
        kind: 'insight',
        title: { en: 'Heavy 3x Load vs Supabase Free Quotas', ar: 'أرقام العمل الكثيف (3x) مقابل حدود Supabase Free' },
        body: {
          en: [
            'Our Python simulation (<code>simulations/capacity_simulation.py</code>) proves 1 clinic under Heavy 3x interaction stays comfortably inside Free quotas for development & pilot testing:',
            '<code>1.48 / 5 GB</code> Egress (29.5%), <code>135k / 2M</code> Realtime msgs (6.8%), <code>105 / 200</code> Connections (52.5%), and <code>≤ 6,005 / 50k</code> MAU (12%).'
          ],
          ar: [
            'تؤكد محاكاة Python أن عيادة واحدة حتى في العمل الكثيف (3x) تبقى ضمن حدود الخطة المجانية للتجربة والاختبار:',
            'نقل البيانات 1.48 / 5 GB (29.5%)، رسائل Realtime 135k / 2M (6.8%)، والاتصالات 105 / 200 (52.5%).'
          ]
        },
        callout: {
          type: 'warn',
          text: {
            en: 'Free projects pause after 7 days of inactivity and have NO automatic backups. Never run a live clinic permanently on Free!',
            ar: 'الخطة المجانية قد تتوقف بعد 7 أيام خمول ولا تملك نسخاً احتياطية تلقائية — لا تعتمد عليها لتشغيل عيادة حقيقية 24/7!'
          }
        },
        changes: [
          { op: 'mod', en: 'Pilot Free verdict: PASS with monitoring', ar: 'حكم التجربة على Free: مناسب مع المراقبة' }
        ],
        hud: [
          { label: 'EGRESS (3X)', value: '1.48 / 5 GB', level: 'good' },
          { label: 'RT MSGS (3X)', value: '135k / 2M', level: 'good' },
          { label: 'CONNS', value: '105 / 200', level: 'good' },
          { label: 'DB YR 1', value: 'Monitor', level: 'warn' }
        ],
        nodes: [
          { id: 'sim', type: 'prism', x: 200, y: 245, title: 'Heavy 3x Clinic', sub: '151,200 ops/mo', color: 'yellow', load: 52 },
          { id: 'mon', type: 'laptop', x: 465, y: 245, title: 'Super Admin HUD', sub: 'k6 + Real Usage', color: 'blue' }
        ],
        links: [
          { from: 'sim', to: 'mon', style: 'beat', label: 'Daily telemetry check' }
        ],
        packets: [
          { from: 'sim', to: 'mon', kind: 'back', count: 2, speed: 0.44 }
        ],
        card: {
          x: 545, y: 145, title: 'HEAVY 3X MONTHLY',
          rows: [
            { k: 'Egress', v: '1.48 / 5 GB (29.5%)', tone: 'good' },
            { k: 'Realtime', v: '135k / 2M (6.8%)', tone: 'good' },
            { k: 'Connections', v: '105 / 200 (52.5%)', tone: 'good' },
            { k: 'Live Prod', v: 'Upgrade Pro $25/mo', tone: 'warn' }
          ]
        }
      },
      {
        shortLabel: { en: 'Go-Live Plan', ar: 'خطة الإطلاق' },
        kind: 'recap',
        title: { en: 'Build Free → Test with k6 → Launch on Pro ($25/mo)', ar: 'ابنِ مجاناً ← اختبر بـ k6 ← أطلق على Pro ($25/شهر)' },
        body: {
          en: [
            'Start on <code>Supabase Free ($0)</code> to build Phase 1 (DB + Atomic Scheduling Lock) and run your 100-user <code>k6</code> stress test.',
            'Before the first live dental clinic depends on it daily, switch to <code>Supabase Pro ($25/mo)</code> for 24/7 uptime, daily backups + PITR, and clean scaling to 100+ SaaS clinics!'
          ],
          ar: [
            'ابدأ مجاناً لبناء قاعدة البيانات ومحرك المواعيد الذري واختباره بـ 100 مستخدم عبر k6.',
            'وقبل اعتماد العيادة الحقيقية على النظام يومياً، انتقل إلى Supabase Pro ($25/شهر) لضمان 24/7 والنسخ الاحتياطية اليومية والتوسع لمئات العيادات!'
          ]
        },
        callout: {
          type: 'tip',
          text: {
            en: 'You now understand the entire Dentist Clinic Smart Management System! Check docs/07-implementation-roadmap/ to start building Phase 1.',
            ar: 'أصبحت الآن تملك الصورة الكاملة للنظام! راجع docs/07-implementation-roadmap/ لبدء تنفيذ المرحلة الأولى.'
          }
        },
        changes: [
          { op: 'add', en: 'Full Free -> Pro -> 100+ Clinics Roadmap Ready', ar: 'اكتمال خارطة الإطلاق والتوسع بالكامل' }
        ],
        hud: [
          { label: 'PILOT', value: 'Free $0', level: 'good' },
          { label: 'LIVE CLINIC', value: 'Pro $25/mo', level: 'good' },
          { label: 'SAAS SCALE', value: '100+ Clinics', level: 'good' }
        ],
        nodes: [
          { id: 's1', type: 'prism', x: 155, y: 295, title: '1. Pilot ($0)', sub: 'Build + k6 Test', color: 'green', load: 28 },
          { id: 's2', type: 'prism', x: 425, y: 245, title: '2. Live ($25/mo)', sub: '24/7 + Backups', color: 'yellow', load: 35 },
          { id: 's3', type: 'db', x: 695, y: 195, title: '3. 100+ Clinics', sub: 'Partition + Shard', color: 'purple' }
        ],
        links: [
          { from: 's1', to: 's2', style: 'solid', label: 'Before Go-Live' },
          { from: 's2', to: 's3', style: 'beat', label: 'Zero rewrite' }
        ],
        packets: [
          { from: 's1', to: 's2', kind: 'back', count: 2, speed: 0.44 },
          { from: 's2', to: 's3', kind: 'back', count: 2, speed: 0.44 }
        ]
      }
    ]
  }
];
