/* ==========================================================================
   Dentist Clinic — Complete Single-Canvas Master Blueprint Data
   ALL 20 architectural units, 5 zones, exact links, SQL/channels/tools,
   and 6 live interactive scenarios in ONE single unified diagram.
   ========================================================================== */

window.ClinicBlueprint = {
  UI: {
    en: {
      brand: 'Dentist Clinic · <mark>One Master System</mark>',
      langBtn: 'العربية',
      resetBtn: 'Reset',
      controlsHead: 'CAPACITY & SYSTEM CONTROLS',
      scenariosHead: 'LIVE SYSTEM SCENARIOS',
      planLbl: 'HOSTING PLAN',
      slidersHead: 'WORKLOAD & CAPACITY',
      togglesHead: 'ARCHITECTURE SWITCHES',
      limitsHead: 'LIVE LIMITS & HEALTH',
      advisorHead: 'WHAT BREAKS & WHAT TO CHANGE',
      inspectorHead: 'CLICKED UNIT DEEP INSPECTOR',
      inspectorHint: 'Click any of the 20 units on the diagram to inspect its exact tools, SQL, metrics & limits.',
      allHealthy: 'ALL SYSTEM LIMITS HEALTHY',
      warnLimits: 'WARNING: APPROACHING LIMITS',
      badLimits: 'BOTTLENECK DETECTED — ACTION REQUIRED',
      noFixesNeeded: 'Everything is running inside safe thresholds! Try raising capacity sliders or triggering "Stress / Break Limits" to explore system boundaries.',
      replay: 'Replay',
      pause: 'Pause',
      play: 'Play',
      fit: 'Fit',
      expand: 'Expand',
      collapse: 'Panels',
      stageHint: 'Click any of the 20 units to inspect · Scroll to zoom · Drag to pan · Press F to expand',
      docsLink: '← Markdown Docs',
      hud: {
        chair: 'CHAIR LOAD',
        db: 'DB YR 1→3',
        egress: 'EGRESS/MO',
        rt: 'RT MSGS',
        conns: 'CONNS',
        storage: 'STORAGE'
      },
      labels: {
        treatedPerDay: 'Treated Patients / Day',
        bookingsPerDay: '24/7 Bookings / Day',
        onlinePatients: 'Online Patients (Peak)',
        staffOnline: 'Clinic Staff Screens (24h)',
        workHours: 'Work Day Hours',
        doctors: 'Dentists / Chairs',
        patientBase: 'Patient Base (Retention)',
        trafficMode: 'Human Interaction Load',
        cacheShield: 'TanStack Cache + 400ms Debounce',
        realtimeScope: 'Realtime Broadcast Scope',
        retention: 'Visit Retention Policy',
        filesMode: 'Medical Files / X-Rays'
      },
      opts: {
        normal: 'Normal (1.5x)',
        heavy: 'Heavy (3.0x)',
        on: 'ON (Protected)',
        off: 'OFF (5x Storm!)',
        scoped: 'Scoped (Staff+1)',
        global: 'Global (All Online!)',
        keep3_archive: 'Last 3 + Cold Archive',
        keep3_delete: 'Last 3 + Hard Delete',
        keep_all: 'Keep ALL History',
        none: 'Text Only (0 KB)',
        docs: 'PDFs (200 KB/visit)',
        xrays: 'X-Rays (2 MB/visit)'
      },
      legend: {
        req: 'API request',
        back: 'live push / reply',
        write: 'atomic DB write',
        kill: 'blocked (409) / overload'
      }
    },
    ar: {
      brand: 'نظام عيادة الأسنان · <mark>المخطط الشامل الواحد</mark>',
      langBtn: 'English',
      resetBtn: 'إعادة ضبط',
      controlsHead: 'التحكم في السعة وإعدادات النظام',
      scenariosHead: 'الحالات الحية للنظام (اختبر أي حالة)',
      planLbl: 'خطة الاستضافة',
      slidersHead: 'حجم العمل والسعة (غيّر لترى الحدود)',
      togglesHead: 'مفاتيح المعمارية والأدوات',
      limitsHead: 'القياسات الحية وحدود النظام',
      advisorHead: 'ماذا ينهار؟ وماذا تغيّر بالضبط؟',
      inspectorHead: 'تفاصيل الوحدة المختارة من الرسم',
      inspectorHint: 'اضغط على أي وحدة من الـ 20 وحدة داخل الرسم لمعرفة أدواتها الدقيقة وجداولها وحدودها.',
      allHealthy: 'النظام يعمل بأمان كامل ضمن كل الحدود',
      warnLimits: 'تحذير: الاقتراب من حدود بعض الموارد',
      badLimits: 'اختناق مكتشف — يلزم تعديل فوري!',
      noFixesNeeded: 'كل قياسات النظام خضراء ومستقرة! جرّب رفع شرائط السعة أو تفعيل "اختبار كسر الحدود" لترى أين يختنق النظام وماذا تغيّر.',
      replay: 'إعادة',
      pause: 'إيقاف',
      play: 'تشغيل',
      fit: 'ملاءمة',
      expand: 'ملء العرض',
      collapse: 'إظهار القوائم',
      stageHint: 'اضغط على أي وحدة من الـ 20 للتفاصيل · عجلة الفأرة للتكبير · اسحب للتحريك · اضغط F للتوسيع',
      docsLink: 'ملفات التوثيق الكاملة →',
      hud: {
        chair: 'ضغط الكرسي',
        db: 'القاعدة 1→3س',
        egress: 'النقل/شهر',
        rt: 'رسائل البث',
        conns: 'الاتصالات',
        storage: 'التخزين'
      },
      labels: {
        treatedPerDay: 'المرضى المعالجون يومياً',
        bookingsPerDay: 'الحجوزات اليومية (24/7)',
        onlinePatients: 'المرضى المتصلون بالتزامن',
        staffOnline: 'شاشات العيادة (مفتوحة 24س)',
        workHours: 'ساعات العمل اليومية',
        doctors: 'عدد الأطباء / الكراسي',
        patientBase: 'قاعدة المرضى (لحساب التوفير)',
        trafficMode: 'كثافة التفاعل البشري',
        cacheShield: 'درع الكاش + تأخير البحث 400ms',
        realtimeScope: 'نطاق البث اللحظي Realtime',
        retention: 'سياسة حفظ السجلات الطبية',
        filesMode: 'الملفات والصور (أشعة الأسنان)'
      },
      opts: {
        normal: 'عادي (1.5x)',
        heavy: 'كثيف (3.0x)',
        on: 'مفعّل (محمي)',
        off: 'معطّل (ضغط 5x!)',
        scoped: 'موجّه (الطاقم + 1)',
        global: 'عام (كل المتصلين!)',
        keep3_archive: 'آخر 3 + أرشيف مشفر',
        keep3_delete: 'آخر 3 + حذف نهائي',
        keep_all: 'حفظ الكل بلا حذف',
        none: 'نصوص فقط (0 KB)',
        docs: 'وثائق PDF (200KB)',
        xrays: 'أشعة أسنان (2MB)'
      },
      legend: {
        req: 'طلب API',
        back: 'رد / بث لحظي',
        write: 'كتابة ذرية / قفل DB',
        kill: 'رفض تعارض (409) / اختناق'
      }
    }
  },

  /* ==================== 5 ARCHITECTURAL ZONES ON ONE COMPACT 1560x880 CANVAS ==================== */
  ZONES: [
    { id: 'z1', x: 18,  y: 18, w: 270, h: 842, color: 'orange', label: { en: '1 · CLINIC INTERFACES (4 ROLES)', ar: '1 · واجهات العيادة (4 أدوار)' } },
    { id: 'z2', x: 306, y: 18, w: 266, h: 842, color: 'yellow', label: { en: '2 · NEXT.JS SHIELD & AUTH', ar: '2 · درع الأداء والحماية' } },
    { id: 'z3', x: 590, y: 18, w: 326, h: 842, color: 'green',  label: { en: '3 · THREE CORE ENGINES', ar: '3 · المحركات الثلاثة الأساسية' } },
    { id: 'z4', x: 934, y: 18, w: 312, h: 842, color: 'purple', label: { en: '4 · POSTGRESQL (6 CORE TABLES)', ar: '4 · قاعدة POSTGRESQL (6 جداول)' } },
    { id: 'z5', x: 1264,y: 18, w: 278, h: 842, color: 'blue',   label: { en: '5 · REALTIME, JOBS & BACKUPS', ar: '5 · البث والمهام والنسخ' } }
  ],

  /* ==================== ALL 20 SYSTEM UNITS IN ONE UNIFIED MASTER CANVAS ==================== */
  NODES: [
    // ZONE 1 — 4 CLINIC PORTALS (x=153)
    {
      id: 'p_web', zone: 'z1', type: 'laptop', x: 153, y: 125, w: 240, h: 132, color: 'orange',
      title: 'Patient Portal (24/7)',
      sub: 'Next.js Web + Mobile',
      bullets: ['Register ONCE (auto profile)', 'Pick valid open slot 1–4 wks', 'Live ETA + Cancel/Reschedule'],
      badge: 'ROLE: patient',
      spec: {
        role: { en: '24/7 Self-Service Patient Booking & Status Portal', ar: 'بوابة المريض للحجز ومتابعة الدور 24/7' },
        goal: { en: 'Eliminates phone bottlenecks, repetitive forms, and blind clinic waiting.', ar: 'يلغي فوضى الهاتف، إعادة كتابة البيانات، والانتظار العشوائي في العيادة.' },
        tools: 'Next.js · Supabase Auth · Scoped WebSocket (patient:{id}:status)',
        details: {
          en: 'Patients register their profile once, pick only valid open intervals matching their dental treatment duration, receive instant atomic confirmation at any hour (even 3:00 AM), and watch live ETA updates from home.',
          ar: 'يسجل المريض بياناته مرة واحدة، يرى فقط الأوقات المتاحة فعلياً لنوع علاجه، يحصل على تأكيد فوري حتى الساعة 3 صباحاً، ويتابع وقت دخوله من المنزل.'
        },
        limitNote: { en: 'Only opens a Realtime socket on the DAY of the visit so future-week browsers use 0 live connections.', ar: 'يفتح اتصال WebSocket في يوم الزيارة فقط حتى لا تستهلك الحجوزات المستقبلية اتصالات حية.' }
      }
    },
    {
      id: 'r_desk', zone: 'z1', type: 'laptop', x: 153, y: 318, w: 240, h: 132, color: 'green',
      title: 'Receptionist Desk',
      sub: '24h Open Clinic Screen',
      bullets: ['Sees overnight 24/7 bookings', '1-Click Check-In -> Live Queue', '400ms debounced patient search'],
      badge: 'ROLE: receptionist',
      spec: {
        role: { en: 'Front Desk Schedule & Waiting-Room Controller', ar: 'لوحة موظفة الاستقبال وإدارة الطابور' },
        goal: { en: 'Replaces paper notebooks and stops endless "who is next?" questions.', ar: 'يستبدل الدفاتر الورقية ويوقف فوضى أسئلة من سيدخل بعد ذلك.' },
        tools: 'Next.js · TanStack Query · Broadcast (clinic:queue)',
        details: {
          en: 'All overnight bookings appear cleanly at 08:00 AM. Clicking Arrived transitions a patient into Today Live Queue; reception cannot modify private doctor diagnoses.',
          ar: 'كل الحجوزات الليلية تظهر مرتبة صباحاً. نقرة "وصل" تنقل المريض إلى الطابور الحي فوراً، دون صلاحية لتعديل التشخيص الطبي.'
        },
        limitNote: { en: 'Idle WebSocket open 24h consumes 0 polling requests/sec.', ar: 'بقاء الشاشة مفتوحة 24 ساعة عبر WebSocket يستهلك 0 طلبات Polling.' }
      }
    },
    {
      id: 'd_chair', zone: 'z1', type: 'laptop', x: 153, y: 512, w: 240, h: 132, color: 'blue',
      title: 'Dentist Chair View',
      sub: 'Instant <100ms Clinical UI',
      bullets: ['⚠ Red Allergies Banner on top', '5 Lifetime Counters (Att/Abs)', 'Last 3 Visits + Tooth/Tx Notes'],
      badge: 'ROLE: dentist',
      spec: {
        role: { en: 'Chairside Clinical Workspace ("What they have & Last Time")', ar: 'شاشة كرسي الطبيب (ماذا لديه وماذا عالجنا آخر مرة)' },
        goal: { en: 'Gives the dentist full patient context in <2 seconds and saves new treatment notes in 1 click.', ar: 'يمنح الطبيب القصة الطبية كاملة في ثانيتين ويحفظ العلاج الجديد بنقرة واحدة.' },
        tools: 'Next.js · Indexed Top-3 Read · Broadcast (doctor:{id}:room)',
        details: {
          en: 'Shows medical/allergy warnings, lifetime attendance reliability, last 3 completed consultations (tooth #, diagnosis, treatment), upcoming bookings, and next patient waiting at door.',
          ar: 'يعرض التنبيهات الطبية والحساسية، عدادات الحضور والغياب، آخر 3 زيارات (السن، التشخيص، العلاج)، الحجوزات القادمة، والمريض التالي.'
        },
        limitNote: { en: 'Monitor chair utilization: >95% (>50 pts on 1 chair/10h) requires a 2nd dentist/chair or longer hours.', ar: 'راقب ضغط الكرسي: تجاوز 95% (أكثر من 50 مريضاً على كرسي واحد في 10س) يتطلب إضافة كرسي/طبيب ثانٍ.' }
      }
    },
    {
      id: 'admin', zone: 'z1', type: 'laptop', x: 153, y: 710, w: 240, h: 132, color: 'purple',
      title: 'Clinic Manager Panel',
      sub: 'Schedules, KPIs & Quotas',
      bullets: ['Set work hours, breaks & mins', 'Avg real visit & wait analytics', 'Live DB, Egress & Backup HUD'],
      badge: 'ROLE: clinic_manager',
      spec: {
        role: { en: 'Operations Settings, Analytics & Resource Monitor', ar: 'إدارة ساعات العمل والإحصائيات ومراقبة الموارد' },
        goal: { en: 'Gives clinic leadership exact timing metrics and early warning before any cloud quota is hit.', ar: 'يمنح إدارة العيادة متوسط مدة الاستشارات الفعلي وتنبيهاً مبكراً قبل امتلاء أي مورد.' },
        tools: 'PostgreSQL Views · pg_database_size() · Backup Timestamp Check',
        details: {
          en: 'Controls working hours, holidays, treatment durations (10/15/30/45m), retention policy mode, and tracks real daily DB MB, Bandwidth, Connections, and No-Show rates.',
          ar: 'يتحكم بساعات العمل، مدد العلاجات، سياسة الحفظ، ويراقب حجم القاعدة والـ Egress والاتصالات ومعدل الغياب يومياً.'
        },
        limitNote: { en: 'Triggers alerts at 70% of any Supabase quota so upgrades happen smoothly before problems.', ar: 'يرسل تنبيهاً عند 70% من أي حد حتى تتم الترقية بهدوء قبل حدوث أي توقف.' }
      }
    },

    // ZONE 2 — NEXT.JS PERFORMANCE SHIELD & AUTH (x=437)
    {
      id: 'cache', zone: 'z2', type: 'prism', x: 439, y: 125, w: 236, h: 132, color: 'green',
      title: 'TanStack Query Cache',
      sub: 'Client RAM Cache Layer',
      bullets: ['~70% reads served at 0ms', 'Stops 5x human tab-click storm', 'Surgical invalidate on RT ping'],
      badge: '5x -> 1.2x–1.5x',
      spec: {
        role: { en: 'In-Memory Client Data Cache (Stale-While-Revalidate)', ar: 'طبقة الكاش الذكية في ذاكرة المتصفح' },
        goal: { en: 'Eliminates redundant database reads when staff jump rapidly between clinic tabs.', ar: 'يمنع إعادة تحميل قاعدة البيانات عند تنقل الموظفين السريع بين الصفحات.' },
        tools: '@tanstack/react-query · staleTime: 60s–5m · Query Key Invalidation',
        details: {
          en: 'Caches schedule grids, service lists, and patient summaries locally. Switching tabs costs 0 ms and 0 KB of Egress. Invalidated surgically ONLY when a scoped Realtime Broadcast arrives.',
          ar: 'يخزّن الجداول والخدمات وملخصات المرضى مؤقتاً. العودة لأي صفحة تكلف 0ms و0KB، ولا يُعاد الجلب إلا عند وصول إشعار بث لحظي.'
        },
        limitNote: { en: 'Turning this OFF multiplies requests & Egress to 5x — immediately threatening the 5 GB Free Egress limit!', ar: 'تعطيله يضاعف الطلبات والـ Egress إلى 5 أضعاف ويهدد حد 5GB المجاني فوراً!' }
      }
    },
    {
      id: 'debounce', zone: 'z2', type: 'prism', x: 439, y: 318, w: 236, h: 132, color: 'blue',
      title: 'Debounce + Paging + Lazy',
      sub: 'Bandwidth Optimizer',
      bullets: ['400ms search debounce (5->1)', 'Keyset cursor paging (~20KB)', 'Lazy-load deep visit details'],
      badge: 'EGRESS SHIELD',
      spec: {
        role: { en: 'Search Debounce, Keyset Pagination & Lazy Clinical Loader', ar: 'تأخير البحث 400ms، الترقيم بالمؤشر، والتحميل الكسول' },
        goal: { en: 'Keeps every API payload tiny (~5–20 KB) and prevents full-table scans.', ar: 'يبقي كل استجابة صغيرة جداً (~5–20KB) ويمنع جلب آلاف الصفوف دفعة واحدة.' },
        tools: '400ms Debounce · WHERE (start_time, id) < ($1, $2) LIMIT 25',
        details: {
          en: 'Typing "Ahmed" fires 1 SQL query instead of 5. Patient directories load 25 rows/page using keyset cursors (never slow OFFSET). Patient profiles load header + counters first.',
          ar: 'كتابة "أحمد" ترسل استعلاماً واحداً بدلاً من 5. قائمة المرضى تجلب 25 صفاً فقط بالصفحة، وملف المريض يفتح بالملخص أولاً.'
        },
        limitNote: { en: 'Static HTML/JS/CSS shell is served from Vercel/CDN (0 KB Supabase Egress).', ar: 'ملفات الموقع الثابتة تُخدم من CDN/Vercel (0 KB من رصيد Supabase).' }
      }
    },
    {
      id: 'auth', zone: 'z2', type: 'prism', x: 439, y: 512, w: 236, h: 132, color: 'yellow',
      title: 'Supabase Auth (JWT)',
      sub: 'Identity & Session Gate',
      bullets: ['Role stamped in signed JWT', 'Links auth_user_id -> patient', '50k Free / 100k Pro MAU'],
      badge: 'SECURITY GATE',
      spec: {
        role: { en: 'Authentication & Role-Stamped JWT Issuer', ar: 'بوابة المصادقة وإصدار رموز JWT بالأدوار' },
        goal: { en: 'Authenticates patients & clinic staff securely so PostgreSQL RLS enforces medical privacy.', ar: 'يتحقق من هوية المرضى والطاقم ليفرض PostgreSQL صلاحيات كل دور بدقة.' },
        tools: 'Supabase Auth · JWT Claims (role) · auth.uid()',
        details: {
          en: 'Handles patient sign-up/login (one-time registration linked to patients.auth_user_id) and staff logins with signed roles: patient, receptionist, dentist, clinic_manager.',
          ar: 'يدير تسجيل المرضى لمرة واحدة وربطهم بملفاتهم الدائمة، ويمرر الدور الموقّع لكل طلب نحو قاعدة البيانات.'
        },
        limitNote: { en: 'Even at 200 new bookings/day, max MAU is ≤ 6,005/mo (12% of 50,000 Free quota).', ar: 'حتى مع 200 حجز جديد يومياً، أقصى مستخدمين نشطين شهرياً ~6,005 فقط (12% من حد 50,000).' }
      }
    },
    {
      id: 'backoff', zone: 'z2', type: 'prism', x: 439, y: 710, w: 236, h: 132, color: 'slab',
      title: 'Wi-Fi Backoff & Resync',
      sub: 'Connection Resilience',
      bullets: ['Exponential: 1s->2s->4s->30s', 'Jitter prevents reconnect flood', '1 clean state resync on return'],
      badge: 'RESILIENCE',
      spec: {
        role: { en: 'Exponential Backoff Reconnection & Offline Recovery', ar: 'إعادة الاتصال المتدرجة ومقاومة تقطع الإنترنت' },
        goal: { en: 'Keeps clinic screens calm during unstable Wi-Fi without self-DDoSing the API.', ar: 'يحمي الخادم من طوفان الطلبات عند انقطاع وعودة إنترنت العيادة.' },
        tools: 'Backoff 1s -> 2s -> 4s -> 8s -> 30s + Random Jitter',
        details: {
          en: 'When clinic Wi-Fi drops, open dashboards pause gracefully, wait exponentially increasing intervals with jitter, reconnect their WebSocket cleanly, and fetch 1 compact delta resync.',
          ar: 'عند انقطاع الإنترنت، تتوقف الشاشات بهدوء ثم تعيد الاتصال بتدرج زمني عشوائي وتجلب تحديثاً واحداً للحالة.'
        },
        limitNote: { en: 'Test with Scenario "Wi-Fi Drop" above to see graceful recovery live.', ar: 'اختبر حالة "انقطاع Wi-Fi" بالأعلى لترى آلية التعافي مباشرة.' }
      }
    },

    // ZONE 3 — THREE CORE PRODUCTION ENGINES (x=751)
    {
      id: 'e_sched', zone: 'z3', type: 'prism', x: 753, y: 162, w: 296, h: 204, color: 'yellow',
      title: 'ENGINE 1 · Scheduling Engine',
      sub: 'Future Horizon: 1–4 Weeks (24/7)',
      bullets: [
        'Work Hours (08:00–18:00) − Breaks',
        'Variable Services: 10 / 15 / 30 / 45m',
        'Open Slots computed in <5 ms',
        'book_appointment() Atomic RPC',
        '100 clicks @ 10:00 -> 1 Win / 99 (409)',
        'Cancel instantly re-opens slot'
      ],
      badge: 'ZERO CONFLICTS',
      spec: {
        role: { en: 'Core Engine #1 — Automated Zero-Conflict Scheduling', ar: 'المحرك الأول — الجدولة التلقائية بدون أي تداخل' },
        goal: { en: 'Eliminates random booking times and makes double-bookings physically impossible.', ar: 'ينهي المواعيد العشوائية ويجعل تداخل حجزين مستحيلاً فيزيائياً.' },
        tools: 'book_appointment() PL/pgSQL · btree_gist EXCLUDE · tstzrange [)',
        details: {
          en: 'Generates valid open slots strictly from doctor_schedules minus breaks minus active booked ranges fitting service_types.duration_minutes. Commits inside an ACID transaction guarded by PostgreSQL GiST exclusion lock.',
          ar: 'يولّد الأوقات المتاحة تلقائياً من ساعات العمل مطروحاً منها الاستراحات والحجوزات، ويؤكد الحجز داخل معاملة ذرية محمية بقيد GiST.'
        },
        limitNote: { en: 'Handles 1,000+ bookings/day easily on PostgreSQL; main limit is physical dentist chair minutes.', ar: 'يتحمل أكثر من 1,000 حجز يومياً بسهولة؛ الحد الحقيقي هو دقائق عمل الطبيب الفعلية.' }
      }
    },
    {
      id: 'e_queue', zone: 'z3', type: 'prism', x: 753, y: 440, w: 296, h: 204, color: 'green',
      title: 'ENGINE 2 · Live Queue Engine',
      sub: 'Today ONLY (Strictly Separated!)',
      bullets: [
        'Days 2–30 stay OFF live stream',
        '7 States: booked -> arrived -> wait',
        '-> in_chair -> completed / absent',
        'Dynamic ETA = Rem Chair + Ahead',
        'Auto-shifts on +15m overrun',
        'Triggers "Leave Home Now" push'
      ],
      badge: 'LIVE DYNAMIC ETA',
      spec: {
        role: { en: 'Core Engine #2 — Today’s Live Waiting Room & ETA Engine', ar: 'المحرك الثاني — طابور الانتظار الحي وحساب ETA الديناميكي' },
        goal: { en: 'Empties overcrowded waiting rooms by updating real wait times live and alerting patients at home.', ar: 'يُفرغ قاعة الانتظار المزدحمة عبر تحديث الأوقات لحظياً وتنبيه المرضى قبل مغادرة المنزل.' },
        tools: '7-State Lifecycle · arrived_at/started_at/completed_at · Broadcast',
        details: {
          en: 'Strictly separated from future appointments. Whenever a chair runs long, finishes early, or a patient is absent, ETA recalculates immediately and pushes scoped updates to staff + affected patient.',
          ar: 'مفصول تماماً عن المواعيد المستقبلية. عند أي تأخير أو إنهاء مبكر أو غياب، يعيد حساب وقت الانتظار ويرسل إشعاراً فورياً.'
        },
        limitNote: { en: 'Must stay scoped to TODAY’s patients — subscribing future-week patients explodes Realtime connections!', ar: 'يجب حصره بمرضى اليوم فقط — إشراك مرضى الأسبوع القادم يستهلك اتصالات Realtime بسرعة!' }
      }
    },
    {
      id: 'e_mem', zone: 'z3', type: 'prism', x: 753, y: 718, w: 296, h: 204, color: 'blue',
      title: 'ENGINE 3 · Patient Memory',
      sub: 'Instant Recall + Bounded DB',
      bullets: [
        'Chair Card loads in <100ms O(1)',
        'Medical Alerts + 5 Counters (20B)',
        'Hot Last 3 Visits + Future Slots',
        'finalize_stats() Idempotent Trigger',
        'Nightly pg_cron ROW_NUMBER() > 3',
        '-85% old rows (~871MB @ 10k pts)'
      ],
      badge: '85% LIGHTER DB',
      spec: {
        role: { en: 'Core Engine #3 — Instant Clinical Recall & Bounded Retention', ar: 'المحرك الثالث — ذاكرة المريض الفورية وتقليص القاعدة 85%' },
        goal: { en: 'Answers "what do they have & what did we do last time?" in <100ms while preventing multi-year DB bloat.', ar: 'يجيب عن حالة المريض وآخر علاج في أقل من 100ms مع منع تضخم قاعدة البيانات عبر السنين.' },
        tools: 'patients 5 Counters · stats_finalized · pg_cron ROW_NUMBER() > 3',
        details: {
          en: 'Keeps all future bookings + last 3 completed visits hot for O(1) chair reads, preserves permanent lifetime attendance counters, and archives/prunes rows #4+ cleanly inside 1 transaction.',
          ar: 'يُبقي كل المواعيد المستقبلية وآخر 3 زيارات مكتملة ساخنة، ويحفظ عدادات الحضور مدى الحياة، ويؤرشف أو يحذف ما قبل آخر 3 في معاملة واحدة.'
        },
        limitNote: { en: 'Switching to "Keep ALL History" grows hot tables 3.5x faster; Cold Archive keeps 85% DB savings + legal safety!', ar: 'اختيار "حفظ الكل" يضخم القاعدة 3.5x أسرع؛ الأرشيف البارد يمنحك نفس توفير الـ85% مع أمان قانوني.' }
      }
    },

    // ZONE 4 — POSTGRESQL 6-TABLE DATABASE CORE (x=1089)
    {
      id: 'tbl_sched', zone: 'z4', type: 'prism', x: 1090, y: 112, w: 280, h: 116, color: 'yellow',
      title: 'doctors · schedules · services',
      sub: 'Work Rules & Durations',
      bullets: ['doctor_id · day_of_week · breaks', 'service_types (10/15/30/45 min)'],
      badge: '3 CONFIG TABLES',
      spec: {
        role: { en: 'Doctor Calendars, Breaks & Dental Treatment Durations', ar: 'جداول الأطباء، ساعات العمل، الاستراحات ومدد العلاجات' },
        goal: { en: 'Single authoritative source for valid work windows and official treatment lengths.', ar: 'المصدر الرسمي الوحيد لأوقات العمل ومدد كل علاج.' },
        tools: 'UNIQUE(doctor_id, day_of_week) · CHECK(work_end > work_start)',
        details: {
          en: 'Stores each dentist’s weekly schedule, protected break windows, holiday overrides, and official service durations so the client can never forge appointment lengths.',
          ar: 'يخزن جدول كل طبيب واستراحاته وإجازاته ومدد الخدمات الرسمية حتى لا يتمكن المتصفح من تمرير مدة غير صحيحة.'
        },
        limitNote: { en: 'Tiny config tables (<50 KB total) cached aggressively in TanStack Query.', ar: 'جداول صغيرة جداً (<50KB) تُخزّن بقوة في الكاش.' }
      }
    },
    {
      id: 'tbl_patients', zone: 'z4', type: 'prism', x: 1090, y: 266, w: 280, h: 122, color: 'blue',
      title: 'patients (Profile + Stats)',
      sub: 'One-Time Registration Row',
      bullets: ['auth_user_id UK · medical_alerts', '5 Counters: total/att/cons/abs/can'],
      badge: '20 BYTES STATS',
      spec: {
        role: { en: 'Persistent Patient Profiles, Allergies & Lifetime Counters', ar: 'ملفات المرضى الدائمة، التنبيهات الطبية وعدادات الالتزام' },
        goal: { en: 'Zero re-typing on future bookings and O(1) lifetime attendance metrics.', ar: 'لا إعادة لكتابة البيانات أبداً وقراءة فورية لإحصائيات الحضور والغياب.' },
        tools: 'idx_patients_full_name · idx_patients_phone · CHECK(count >= 0)',
        details: {
          en: 'Holds personal identity, critical medical_alerts (allergies/conditions), and 5 integer counters (~200 KB total for 10,000 patients) that NEVER shrink when old visits are pruned.',
          ar: 'يحتوي على الهوية، التنبيهات الطبية الحساسة، و5 عدادات رقمية (~200KB لـ 10 آلاف مريض) لا تنقص أبداً عند التنظيف.'
        },
        limitNote: { en: 'Returning patients reuse their row — avoiding duplicate accounts and cutting DB growth.', ar: 'المرضى العائدون يستخدمون نفس الصف مما يمنع التكرار ويقلل حجم القاعدة.' }
      }
    },
    {
      id: 'tbl_appts', zone: 'z4', type: 'db', x: 1090, y: 428, w: 280, h: 128, color: 'purple',
      title: 'appointments [GiST Lock]',
      sub: 'EXCLUDE USING gist (0% Overlap)',
      bullets: ['tstzrange(start,end,"[)") WITH &&', 'Partial Live Queue + Last-3 Index'],
      badge: 'ATOMIC CORE',
      spec: {
        role: { en: 'Core Appointments Table with PostgreSQL GiST Non-Overlap Lock', ar: 'جدول المواعيد الأساسي المحمي بقفل GiST لمنع التداخل' },
        goal: { en: 'Physically guarantees zero double-bookings and tracks every visit timestamp.', ar: 'يضمن فيزيائياً استحالة حجز موعدين متداخلين ويسجل توقيتات الزيارة بدقة.' },
        tools: 'EXCLUDE USING gist · WHERE status NOT IN (cancelled, absent) · stats_finalized',
        details: {
          en: 'Stores all future bookings, today’s live queue rows (indexed via partial WHERE status IN arrived/waiting/in_consultation), and each patient’s last 3 completed appointments.',
          ar: 'يحفظ كل المواعيد المستقبلية، وطابور اليوم بفهرس جزئي سريع، وآخر 3 مواعيد مكتملة لكل مريض.'
        },
        limitNote: { en: 'Main driver of DB growth; Keep-Last-3 cuts historical rows by 85%!', ar: 'أكبر جدول نمواً في القاعدة؛ سياسة آخر 3 زيارات تقلص صفوفه القديمة بنسبة 85%!' }
      }
    },
    {
      id: 'tbl_consults', zone: 'z4', type: 'prism', x: 1090, y: 594, w: 280, h: 122, color: 'orange',
      title: 'consultations (Last 3 Hot)',
      sub: 'Dentist-Only Clinical Notes',
      bullets: ['tooth_or_area · diagnosis · treatment', 'idx_consultations_patient_recent'],
      badge: 'HOT 3-ROW CAP',
      spec: {
        role: { en: 'Clinical Visit Records (Tooth, Diagnosis, Treatment, Notes)', ar: 'سجلات الاستشارات الطبية (السن، التشخيص، العلاج، الملاحظات)' },
        goal: { en: 'Powers the Dentist Chair "What did we do last time?" panel in <100ms.', ar: 'يغذي قسم "ماذا فعلنا آخر مرة؟" في شاشة الطبيب خلال أقل من 100ms.' },
        tools: '1:1 appointment_id UK · RLS Dentist Write-Only · Keep-Last-3 Window',
        details: {
          en: 'Strict 1-to-1 link with completed appointments. Capped at the 3 most recent visits per patient in the hot table (older rows archived/pruned nightly).',
          ar: 'مرتبط 1:1 بكل موعد مكتمل ومحصور بآخر 3 زيارات ساخنة لكل مريض (مع أرشفة/تنظيف الأقدم ليلاً).'
        },
        limitNote: { en: '~2 KB/row + 1.5x index overhead; pruning >3 saves ~500+ MB per 10k patients.', ar: '~2KB لكل صف مع الفهارس؛ تنظيف الأقدم من 3 يوفر أكثر من 500MB لكل 10 آلاف مريض.' }
      }
    },
    {
      id: 'tbl_rls', zone: 'z4', type: 'prism', x: 1090, y: 758, w: 280, h: 118, color: 'green',
      title: 'clinic_settings + Role RLS',
      sub: 'Kernel Security & Config',
      bullets: ['1 Row: Africa/Algiers · retention', 'InitPlan (SELECT auth.uid()) RLS'],
      badge: 'DB PRIVACY WALL',
      spec: {
        role: { en: 'Single-Clinic Settings & PostgreSQL Kernel RLS Enforcement', ar: 'إعدادات العيادة وجدار حماية RLS داخل نواة PostgreSQL' },
        goal: { en: 'Enforces patient privacy and legal retention mode directly inside the database.', ar: 'يفرض خصوصية المرضى وسياسة الاحتفاظ القانونية داخل قاعدة البيانات مباشرة.' },
        tools: 'ENABLE ROW LEVEL SECURITY · (SELECT auth.jwt() ->> role)',
        details: {
          en: 'Stores clinic timezone & retention_mode (archive_then_prune / hard_delete_old / keep_all) and enforces InitPlan RLS policies with zero per-row overhead.',
          ar: 'يحفظ توقيت العيادة ووضع الاحتفاظ (أرشفة ثم تنظيف / حذف / حفظ الكل) ويطبق سياسات RLS السريعة.'
        },
        limitNote: { en: 'Zero extra query latency when JWT checks are wrapped inside (SELECT ...).', ar: 'صفر بطء إضافي بفضل تغليف فحص JWT داخل (SELECT ...).' }
      }
    },

    // ZONE 5 — REALTIME, JOBS, ARCHIVE & BACKUPS (x=1402)
    {
      id: 'rt_hub', zone: 'z5', type: 'prism', x: 1403, y: 128, w: 248, h: 138, color: 'green',
      title: 'Realtime Broadcast',
      sub: 'Scoped Event Channels',
      bullets: ['clinic:queue (Reception+TV)', 'doctor:{id}:room (Dentist)', 'patient:{id}:status (1 Pt)'],
      badge: '6 RECIPIENTS/EV',
      spec: {
        role: { en: 'Supabase Realtime Broadcast (Scoped Low-Bandwidth Sync)', ar: 'بث Supabase Realtime الموجّه منخفض الاستهلاك' },
        goal: { en: 'Syncs every screen in <300ms with 0 polling and 94% fewer messages than global broadcast.', ar: 'يزامن كل الشاشات في أقل من 300ms بصفر Polling ورسائل أقل بـ 94%.' },
        tools: 'Supabase Broadcast · 200 Free / 500 Pro Peak Conns · 2M / 5M Msgs',
        details: {
          en: 'Pushes tiny invalidation signals (never raw medical records) ONLY to clinic staff + the 1 affected patient. Idle connections cost 0 API requests.',
          ar: 'يبث إشارات تحديث خفيفة جداً فقط للطاقم والمريض المعني، ولا يرسل أي بيانات طبية حساسة عبر البث.'
        },
        limitNote: { en: 'Watch BOTH Peak Connections (200 Free) AND Global vs Scoped mode (Global blows 2M msgs!).', ar: 'راقب ذروة الاتصالات (200 في Free) وتأكد دائماً من تفعيل البث الموجّه وليس العام!' }
      }
    },
    {
      id: 'edge_jobs', zone: 'z5', type: 'prism', x: 1403, y: 320, w: 248, h: 132, color: 'blue',
      title: 'Edge Jobs + pg_cron',
      sub: 'Automated Background Ops',
      bullets: ['24h SMS/Push Booking Alert', 'Smart "Leave Home" Push', '02:00 AM Retention Job'],
      badge: '500K FREE / MO',
      spec: {
        role: { en: 'Automated Reminders, Arrival Alerts & Nightly Maintenance', ar: 'التذكيرات التلقائية، تنبيهات الحضور، والمهام الليلية' },
        goal: { en: 'Reduces patient no-shows and runs nightly Keep-Last-3 pruning hands-free.', ar: 'يقلل نسبة غياب المرضى ويشغل تنظيف السجلات ليلاً تلقائياً.' },
        tools: 'Supabase Edge Functions · pg_cron (0 2 * * *)',
        details: {
          en: 'Sends automated booking reminders, triggers "leave for the clinic now" notifications when a patient’s live ETA reaches ~20 min, and runs the transactional Keep-Last-3 job at 02:00 AM.',
          ar: 'يرسل تذكير المواعيد، وينبه المريض قبل 20 دقيقة من دوره، ويشغل مهمة الاحتفاظ بآخر 3 زيارات الساعة 02:00 فجراً.'
        },
        limitNote: { en: 'Uses <15,000 invocations/mo vs 500,000 Free Edge Function limit (<3%).', ar: 'يستهلك أقل من 15,000 استدعاء شهرياً مقارنة بحد 500,000 المجاني (<3%).' }
      }
    },
    {
      id: 'storage_arc', zone: 'z5', type: 'db', x: 1403, y: 514, w: 248, h: 132, color: 'purple',
      title: 'Cold Archive & Files',
      sub: 'Legal Vault + X-Ray Storage',
      bullets: ['Encrypted #4+ Clinical Vault', 'Text: 0 GB · X-Rays -> R2!'],
      badge: '1GB FREE / 100GB PRO',
      spec: {
        role: { en: 'Encrypted Legal Cold Archive & Optional Dental File Storage', ar: 'الأرشيف البارد المشفر وتخزين الملفات والأشعة' },
        goal: { en: 'Preserves legally required old records outside hot PostgreSQL and isolates heavy dental X-rays.', ar: 'يحفظ السجلات الطبية القديمة قانونياً خارج الجداول الساخنة ويعزل صور الأشعة الثقيلة.' },
        tools: 'Encrypted Archive · Optional Cloudflare R2 ($0 Egress) + WebP',
        details: {
          en: 'Text-only clinics use ~0 GB Storage. If you later upload 2 MB dental X-rays, offload images to Cloudflare R2 ($0 egress) so clinic bandwidth stays cheap.',
          ar: 'بالنصوص فقط الاستهلاك ~0GB. إذا أضفت صور أشعة 2MB لاحقاً، انقلها إلى Cloudflare R2 (صفر رسوم Egress).'
        },
        limitNote: { en: 'Try switching "Medical Files" slider to X-Rays (2 MB) to see why R2 offload matters!', ar: 'جرّب تغيير "الملفات والصور" إلى "أشعة أسنان 2MB" لترى متى تحتاج Cloudflare R2 فوراً!' }
      }
    },
    {
      id: 'backups', zone: 'z5', type: 'prism', x: 1403, y: 710, w: 248, h: 132, color: 'yellow',
      title: 'Backups, PITR & 24/7 SLA',
      sub: 'Disaster Recovery Shield',
      bullets: ['Free: 7d pause · 0 auto-bk', 'Pro $25: Daily + PITR + 24/7', 'Quarterly restore drill'],
      badge: 'PRO REQUIRED LIVE',
      spec: {
        role: { en: 'Automated Daily Backups, Point-in-Time Recovery & Zero Pause', ar: 'النسخ الاحتياطية اليومية، الاستعادة اللحظية، وضمان 24/7' },
        goal: { en: 'Guarantees patient data can never be lost and 3:00 AM bookings never hit a paused database.', ar: 'يضمن عدم ضياع بيانات المرضى أبداً وعدم توقف الحجز الليلي.' },
        tools: 'Supabase Pro ($25/mo) · Daily Backups · PITR · External pg_dump',
        details: {
          en: 'Supabase Free is ideal for building & testing, but pauses after 7 idle days and includes no automated backups. Switching to Pro ($25/mo) before live clinic launch activates 24/7 uptime + Daily Backups + PITR.',
          ar: 'الخطة المجانية ممتازة للتطوير والتجربة، لكنها تتوقف بعد 7 أيام خمول وبلا نسخ تلقائية. الترقية إلى Pro ($25/شهر) قبل الإطلاق تضمن الاستمرارية والنسخ اليومي.'
        },
        limitNote: { en: 'Always glows AMBER/RED while Plan = Free to remind you before going live!', ar: 'يضيء باللون التحذيري طالما الخطة Free كتذكير واضح قبل الإطلاق الحقيقي!' }
      }
    }
  ],

  /* ==================== FULL CONNECTIVITY GRAPH ==================== */
  LINKS: [
    // Portals -> Shield & Auth
    { id: 'l_p_cache', from: 'p_web', to: 'cache', style: 'solid' },
    { id: 'l_p_auth',  from: 'p_web', to: 'auth', style: 'dashed' },
    { id: 'l_r_cache', from: 'r_desk', to: 'cache', style: 'solid' },
    { id: 'l_r_deb',   from: 'r_desk', to: 'debounce', style: 'solid' },
    { id: 'l_d_deb',   from: 'd_chair', to: 'debounce', style: 'solid' },
    { id: 'l_d_auth',  from: 'd_chair', to: 'auth', style: 'dashed' },
    { id: 'l_a_auth',  from: 'admin', to: 'auth', style: 'solid' },
    { id: 'l_r_back',  from: 'r_desk', to: 'backoff', style: 'dashed' },

    // Shield -> 3 Core Engines
    { id: 'l_c_sched', from: 'cache', to: 'e_sched', style: 'solid', label: 'Slots / Book' },
    { id: 'l_c_queue', from: 'cache', to: 'e_queue', style: 'beat',  label: 'Queue State' },
    { id: 'l_d_mem',   from: 'debounce', to: 'e_mem', style: 'solid', label: 'Search / Chair' },
    { id: 'l_a_sched', from: 'auth', to: 'e_sched', style: 'dashed' },
    { id: 'l_a_mem',   from: 'auth', to: 'e_mem', style: 'dashed' },
    { id: 'l_b_queue', from: 'backoff', to: 'e_queue', style: 'dashed', label: 'Resync' },

    // 3 Engines -> PostgreSQL Tables
    { id: 'l_es_ts',   from: 'e_sched', to: 'tbl_sched', style: 'solid', label: 'Work Hours' },
    { id: 'l_es_ta',   from: 'e_sched', to: 'tbl_appts', style: 'solid', label: 'Atomic GiST' },
    { id: 'l_eq_ta',   from: 'e_queue', to: 'tbl_appts', style: 'solid', label: 'Live Status' },
    { id: 'l_em_tp',   from: 'e_mem',   to: 'tbl_patients', style: 'solid', label: '5 Counters' },
    { id: 'l_em_tc',   from: 'e_mem',   to: 'tbl_consults', style: 'solid', label: 'Last 3 Hot' },
    { id: 'l_em_rls',  from: 'e_mem',   to: 'tbl_rls', style: 'dashed', label: 'Role RLS' },

    // PostgreSQL -> Realtime, Jobs, Archive & Backups
    { id: 'l_ta_rt',   from: 'tbl_appts', to: 'rt_hub', style: 'beat', label: 'Delta Ping' },
    { id: 'l_ta_job',  from: 'tbl_appts', to: 'edge_jobs', style: 'dashed', label: '24h / ETA' },
    { id: 'l_tc_arc',  from: 'tbl_consults', to: 'storage_arc', style: 'dashed', label: 'Archive #4+' },
    { id: 'l_rls_bk',  from: 'tbl_rls', to: 'backups', style: 'dashed', label: 'Daily / PITR' }
  ],

  /* ==================== 6 LIVE INTERACTIVE SYSTEM SCENARIOS ==================== */
  SCENARIOS: [
    {
      id: 'normal',
      icon: '●',
      label: { en: '24/7 Live Clinic', ar: 'عمل العيادة 24/7' },
      banner: {
        en: 'All 20 units working together: 24/7 bookings, live queue sync, instant chair recall, and nightly retention.',
        ar: 'كل الوحدات الـ20 تعمل بتناغم: حجوزات 24/7، مزامنة الطابور، شاشة الطبيب الفورية، والحفظ الذكي.'
      },
      configPatch: null,
      highlightNodes: null,
      packets: [
        { from: 'p_web', to: 'cache', kind: 'req', count: 1, speed: 0.44 },
        { from: 'cache', to: 'e_sched', kind: 'req', count: 1, speed: 0.44 },
        { from: 'e_sched', to: 'tbl_appts', kind: 'write', count: 1, speed: 0.44 },
        { from: 'r_desk', to: 'cache', kind: 'req', count: 1, speed: 0.4 },
        { from: 'e_queue', to: 'tbl_appts', kind: 'write', count: 1, speed: 0.42 },
        { from: 'tbl_appts', to: 'rt_hub', kind: 'back', count: 2, speed: 0.48 },
        { from: 'rt_hub', to: 'r_desk', kind: 'back', count: 1, speed: 0.25 },
        { from: 'd_chair', to: 'debounce', kind: 'req', count: 1, speed: 0.44 },
        { from: 'e_mem', to: 'tbl_consults', kind: 'back', count: 1, speed: 0.46 },
        { from: 'tbl_consults', to: 'storage_arc', kind: 'write', count: 1, speed: 0.3 }
      ]
    },
    {
      id: 'race100',
      icon: '⚡',
      label: { en: '100 Click 10:00 AM', ar: '100 ضغطة على 10:00' },
      banner: {
        en: 'RACE CONDITION TEST: 100 patients click 10:00 AM simultaneously -> PostgreSQL btree_gist commits 1 winner (~2ms) and cleanly rejects 99 with 409!',
        ar: 'اختبار التصادم: 100 مريض يضغطون على 10:00 في نفس اللحظة ← قفل btree_gist يؤكد 1 فائز فقط ويرفض 99 بأمان (409)!'
      },
      configPatch: null,
      highlightNodes: ['p_web', 'cache', 'auth', 'e_sched', 'tbl_sched', 'tbl_appts', 'rt_hub'],
      packets: [
        { from: 'p_web', to: 'cache', kind: 'req', count: 4, speed: 0.62 },
        { from: 'cache', to: 'e_sched', kind: 'req', count: 4, speed: 0.62 },
        { from: 'e_sched', to: 'tbl_appts', kind: 'write', count: 2, speed: 0.56 },
        { from: 'e_sched', to: 'tbl_appts', kind: 'kill', count: 3, speed: 0.52, bounce: true },
        { from: 'tbl_appts', to: 'rt_hub', kind: 'back', count: 2, speed: 0.5 }
      ]
    },
    {
      id: 'delay15',
      icon: '⏱',
      label: { en: '+15m Root Canal Delay', ar: 'تأخر علاج 15 دقيقة' },
      banner: {
        en: 'DYNAMIC QUEUE RIPPLE: Chair #1 runs +15m long -> Live Queue recalculates downstream ETAs -> Scoped Broadcast pushes updated ETA to Reception & "Leave Later" alert to Patient #4 at home.',
        ar: 'تحديث ديناميكي فوري: تأخر علاج العصب 15 دقيقة ← الطابور يعيد حساب الأوقات ← البث الموجّه يحدث الاستقبال وينبه المريض #4 في منزله.'
      },
      configPatch: null,
      highlightNodes: ['d_chair', 'r_desk', 'p_web', 'cache', 'e_queue', 'tbl_appts', 'rt_hub', 'edge_jobs'],
      packets: [
        { from: 'd_chair', to: 'debounce', kind: 'req', count: 1, speed: 0.46 },
        { from: 'e_queue', to: 'tbl_appts', kind: 'write', count: 2, speed: 0.48 },
        { from: 'tbl_appts', to: 'rt_hub', kind: 'back', count: 3, speed: 0.55 },
        { from: 'tbl_appts', to: 'edge_jobs', kind: 'back', count: 2, speed: 0.5 },
        { from: 'rt_hub', to: 'p_web', kind: 'back', count: 2, speed: 0.34 },
        { from: 'rt_hub', to: 'r_desk', kind: 'back', count: 2, speed: 0.34 }
      ]
    },
    {
      id: 'chair21',
      icon: '🦷',
      label: { en: 'Visit #21 + Keep-Last-3', ar: 'زيارة #21 + آخر 3' },
      banner: {
        en: 'CLINICAL MEMORY FLOW: Dentist opens chair card (<100ms) -> saves Visit #21 -> finalize_stats() increments counters once -> nightly pg_cron moves Visit #18 to Cold Archive (-85% hot rows!).',
        ar: 'مسار السجل الطبي: الطبيب يفتح الملف (<100ms) ← يحفظ الزيارة #21 ← العدادات تزيد +1 ذرياً ← المهمة الليلية تؤرشف الزيارة #18 (توفير 85%)!'
      },
      configPatch: null,
      highlightNodes: ['d_chair', 'debounce', 'e_mem', 'tbl_patients', 'tbl_appts', 'tbl_consults', 'edge_jobs', 'storage_arc'],
      packets: [
        { from: 'd_chair', to: 'debounce', kind: 'req', count: 2, speed: 0.48 },
        { from: 'debounce', to: 'e_mem', kind: 'req', count: 2, speed: 0.48 },
        { from: 'e_mem', to: 'tbl_patients', kind: 'write', count: 2, speed: 0.48 },
        { from: 'e_mem', to: 'tbl_consults', kind: 'write', count: 2, speed: 0.48 },
        { from: 'tbl_consults', to: 'storage_arc', kind: 'write', count: 2, speed: 0.42 }
      ]
    },
    {
      id: 'wifi',
      icon: '📡',
      label: { en: 'Clinic Wi-Fi Drop', ar: 'انقطاع Wi-Fi' },
      banner: {
        en: 'RESILIENCE TEST: Clinic internet drops -> Backoff layer pauses gracefully (1s -> 2s -> 4s + jitter) -> zero server flood -> single clean state resync when Wi-Fi returns.',
        ar: 'اختبار مقاومة الانقطاع: توقف الإنترنت ← طبقة Backoff تنتظر بتدرج ذكي (1s ← 2s ← 4s) ← صفر إغراق للخادم ← مزامنة واحدة نظيفة عند العودة.'
      },
      configPatch: null,
      highlightNodes: ['r_desk', 'd_chair', 'backoff', 'e_queue', 'tbl_appts', 'rt_hub'],
      packets: [
        { from: 'r_desk', to: 'backoff', kind: 'kill', count: 2, speed: 0.38, bounce: true },
        { from: 'backoff', to: 'e_queue', kind: 'back', count: 2, speed: 0.34 },
        { from: 'tbl_appts', to: 'rt_hub', kind: 'back', count: 1, speed: 0.38 }
      ]
    },
    {
      id: 'stress',
      icon: '🔥',
      label: { en: 'Stress / Break Limits', ar: 'اختبار كسر الحدود' },
      banner: {
        en: 'LIMIT BREAKER PRESET APPLIED: 90 patients/day, 500 bookings/day, 230 online patients, Cache OFF, Global Broadcast, X-Rays ON on Free tier! Inspect RED nodes & click 1-Click Fixes on the right!',
        ar: 'تفعيل ضغط كسر الحدود: 90 مريضاً/يوم، 500 حجز، 230 متصلاً، كاش معطّل، بث عام، وأشعة 2MB على Free! شاهد الوحدات الحمراء واضغط أزرار الحل الفوري!'
      },
      configPatch: {
        plan: 'free',
        treatedPerDay: 90,
        bookingsPerDay: 500,
        onlinePatients: 230,
        staffOnline: 8,
        doctors: 1,
        cacheShield: false,
        realtimeScope: 'global',
        retention: 'keep_all',
        filesMode: 'xrays',
        trafficMode: 'heavy'
      },
      highlightNodes: null,
      packets: [
        { from: 'p_web', to: 'cache', kind: 'kill', count: 4, speed: 0.65 },
        { from: 'cache', to: 'e_sched', kind: 'kill', count: 3, speed: 0.62 },
        { from: 'e_sched', to: 'tbl_appts', kind: 'kill', count: 3, speed: 0.6 },
        { from: 'tbl_appts', to: 'rt_hub', kind: 'kill', count: 4, speed: 0.68 },
        { from: 'tbl_consults', to: 'storage_arc', kind: 'kill', count: 3, speed: 0.55 }
      ]
    }
  ]
};
