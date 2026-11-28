/* ==========================================================================
   Solo Dentist Clinic — Illustrated 2.5D System Design Master Blueprint Data
   Spacious 1920 x 1040 canvas · 14 authentic 2.5D hardware/software symbols
   across 5 airy lanes · Explicit port-to-port links · 6 live clinical/HW
   scenarios · Rich EN/AR Click-to-Inspect SQL & Fixed Hardware specs.
   ========================================================================== */

window.ClinicBlueprint = {
  VIEWBOX: { w: 1920, h: 1040 },

  UI: {
    en: {
      brand: 'Solo Dentist Clinic · <mark>Real System Design</mark>',
      langBtn: 'العربية',
      resetBtn: 'Reset',
      controlsToggle: 'Controls',
      rightToggle: 'Limits & Inspector',
      focusOn: 'Focus Canvas',
      focusOff: 'Exit Focus',
      controlsHead: 'SOLO CLINIC & HARDWARE CONTROLS',
      scenariosHead: 'LIVE CLINICAL & HARDWARE SCENARIOS',
      hwBudgetLbl: 'FIXED SERVER HARDWARE BUDGET ($0)',
      clinicStateLbl: 'CLINIC EMERGENCY SWITCH',
      stateActive: '✅ ACTIVE · Accepting Requests',
      stateFrozen: '🚨 EMERGENCY FROZEN · Priority Hold',
      slidersHead: 'SOLO DENTIST WORKLOAD',
      togglesHead: 'OPTIMIZATION & RETENTION SWITCHES',
      limitsHead: 'FIXED HARDWARE TELEMETRY',
      advisorHead: 'LIMITS & $0 ENGINEERING FIXES',
      inspectorHead: 'CLICKED UNIT DEEP INSPECTOR',
      allHealthy: 'ALL FIXED HARDWARE LIMITS HEALTHY',
      warnLimits: 'WARNING: APPROACHING HARDWARE CEILING',
      badLimits: 'LIMIT / FREEZE ALERT — ACTION AVAILABLE',
      noFixesNeeded: 'Every fixed hardware resource (500 MB Disk, 500 MB RAM, 5 GB Bandwidth, 1 GB Vault, 200 Sockets, 2M Msgs) is comfortably green! Try Emergency Freeze, EWMA Learning, or Hardware Limit Stress.',
      replay: 'Replay',
      pause: 'Pause',
      play: 'Play',
      fit: 'Fit',
      stageHint: 'Click any illustrated unit to inspect SQL & limits · Scroll to zoom · Drag to pan · Keys: C Controls · I Limits · F Focus',
      docsLink: '← Markdown Docs',
      hud: {
        chair: 'CHAIR CAP',
        disk: 'DB DISK',
        bw: 'BANDWIDTH',
        socks: 'SOCKETS',
        rt: 'RT MSGS',
        vault: 'VAULT'
      },
      labels: {
        maxPatientsPerDay: 'Daily Patient Cap (1 Chair)',
        bookingsPerDay: '24/7 Booking Requests / Day',
        onlinePatients: 'Online Browsers (Peak)',
        workHours: 'Solo Dentist Work Hours',
        learnedDurationMin: 'EWMA Learned Avg Duration',
        patientBase: 'Patient Base (Keep-Last-3)',
        trafficMode: 'Human Interaction Load',
        cacheShield: 'RAM Cache + 400ms Debounce',
        realtimeScope: 'Realtime Broadcast Scope',
        socketPolicy: 'WebSocket Connection Policy',
        retention: 'Visit Retention Policy',
        filesMode: 'Medical Files / Dental X-Rays',
        zeroCostOps: '$0 Keep-Alive Ping + pg_dump'
      },
      opts: {
        normal: 'Normal (1.5x)',
        heavy: 'Heavy Safety Margin (3.0x)',
        on: 'ON (-70% Reads)',
        off: 'OFF (5x Query Storm!)',
        scoped: 'Scoped (Dentist+Desk+1 Pt)',
        global: 'Global (All Browsers!)',
        today_only: 'Today Queue Only (Low Sockets)',
        all_browsers: 'All 24/7 Browsers (High!)',
        keep3_archive: 'Keep Last 3 + Cold Archive',
        keep3_delete: 'Keep Last 3 + Hard Delete',
        keep_all: 'Keep ALL History (Bloats DB!)',
        none: 'Text Only · 0 KB (Offline X-Rays)',
        compressed: 'Compressed Notes · 100 KB',
        xrays: 'Raw Dental X-Rays · 2 MB!',
        ops_on: 'ON (No 7d Sleep + Nightly Backup)',
        ops_off: 'OFF (7d Pause Risk + 0 Backups!)'
      },
      legend: {
        req: 'booking / query',
        back: 'approve / live push',
        write: 'atomic SQL / EWMA',
        swap: 'counter-offer / shift',
        kill: 'blocked (409 / freeze)'
      }
    },
    ar: {
      brand: 'عيادة طبيب الأسنان الواحد · <mark>تصميم النظام الحي</mark>',
      langBtn: 'English',
      resetBtn: 'إعادة ضبط',
      controlsToggle: 'التحكم',
      rightToggle: 'الحدود والتفاصيل',
      focusOn: 'تركيز الرسم',
      focusOff: 'إنهاء التركيز',
      controlsHead: 'تحكم العيادة وحدود الخادم الثابت',
      scenariosHead: 'السيناريوهات الحية للعيادة والعتاد',
      hwBudgetLbl: 'حدود عتاد الخادم الثابت ($0)',
      clinicStateLbl: 'مفتاح طوارئ العيادة',
      stateActive: '✅ مفتوحة · تستقبل الطلبات',
      stateFrozen: '🚨 مجمّدة للطوارئ · حفظ الأولوية',
      slidersHead: 'حجم عمل الطبيب الواحد',
      togglesHead: 'مفاتيح التحسين والأداء ($0)',
      limitsHead: 'القياسات الحية لحدود العتاد',
      advisorHead: 'الحدود الفيزيائية وحلول التحسين ($0)',
      inspectorHead: 'تفاصيل الوحدة المختارة من الرسم',
      allHealthy: 'جميع موارد الخادم الثابت آمنة وخضراء',
      warnLimits: 'تحذير: الاقتراب من سقف بعض الموارد',
      badLimits: 'تنبيه اختناق أو تجميد — يوجد إجراء متاح!',
      noFixesNeeded: 'كل حدود الخادم الثابت (قرص 500MB، ذاكرة 500MB، نقل 5GB، ملفات 1GB، 200 اتصال، 2M رسالة) خضراء وآمنة! جرّب سيناريو الطوارئ أو تعلم المدة EWMA أو اختبار الضغط.',
      replay: 'إعادة',
      pause: 'إيقاف',
      play: 'تشغيل',
      fit: 'ملاءمة',
      stageHint: 'اضغط على أي وحدة مرسومة لقراءة الـ SQL والحدود · عجلة الفأرة للتكبير · اسحب للتحريك · المفاتيح: C للتحكم · I للحدود · F للتركيز',
      docsLink: 'ملفات التوثيق الكاملة →',
      hud: {
        chair: 'سقف الكرسي',
        disk: 'القرص',
        bw: 'النقل/شهر',
        socks: 'الاتصالات',
        rt: 'البث/شهر',
        vault: 'الملفات'
      },
      labels: {
        maxPatientsPerDay: 'السقف اليومي للمرضى (كرسي واحد)',
        bookingsPerDay: 'طلبات الحجز اليومية (24/7)',
        onlinePatients: 'المتصفحون المتصلون بالتزامن',
        workHours: 'ساعات عمل الطبيب يومياً',
        learnedDurationMin: 'متوسط مدة العلاج المتعلَّم (EWMA)',
        patientBase: 'قاعدة المرضى (لحساب آخر 3)',
        trafficMode: 'هامش كثافة التفاعل البشري',
        cacheShield: 'كاش الذاكرة + تأخير 400ms',
        realtimeScope: 'نطاق البث اللحظي Realtime',
        socketPolicy: 'سياسة اتصالات WebSocket',
        retention: 'سياسة الاحتفاظ بالسجلات',
        filesMode: 'الملفات والصور (أشعة الأسنان)',
        zeroCostOps: 'مهام $0: منع السبات + نسخ pg_dump'
      },
      opts: {
        normal: 'عادي (1.5x)',
        heavy: 'هامش أمان عالٍ (3.0x)',
        on: 'مفعّل (خفض القراءة 70%)',
        off: 'معطّل (عاصفة طلبات 5x!)',
        scoped: 'موجّه (الطبيب + الاستقبال + 1)',
        global: 'عام (لكل المتصفحين!)',
        today_only: 'مرضى اليوم فقط (اتصالات قليلة)',
        all_browsers: 'كل المتصفحين 24/7 (استهلاك عالٍ!)',
        keep3_archive: 'آخر 3 + أرشيف مضغوط',
        keep3_delete: 'آخر 3 + حذف نهائي',
        keep_all: 'حفظ الكل (يملأ قرص 500MB!)',
        none: 'نصوص فقط · 0KB (الأشعة محلياً)',
        compressed: 'وثائق مضغوطة · 100KB',
        xrays: 'أشعة أسنان خام · 2MB!',
        ops_on: 'مفعّل (Ping يومي + نسخ مشفر)',
        ops_off: 'معطّل (خطر سبات 7 أيام وبلا نسخ!)'
      },
      legend: {
        req: 'طلب حجز / قراءة',
        back: 'موافقة / بث لحظي',
        write: 'كتابة SQL / تعلم EWMA',
        swap: 'تبديل وقت / ترحيل',
        kill: 'حظر (409 / تجميد طوارئ)'
      }
    }
  },

  /* ==================== 5 SPACIOUS ARCHITECTURAL LANES (1920 x 1040) ==================== */
  ZONES: [
    { id: 'z1', x: 20,   y: 54, w: 274, h: 964, label: '1 · SOLO CLINIC DEVICES' },
    { id: 'z2', x: 354,  y: 54, w: 274, h: 964, label: '2 · CACHE & PRIVACY SHIELD' },
    { id: 'z3', x: 688,  y: 54, w: 616, h: 964, label: '3 · SMART ENGINE: APPROVAL · EWMA · EMERGENCY · QUEUE' },
    { id: 'z4', x: 1364, y: 54, w: 248, h: 964, label: '4 · POSTGRESQL & VAULT' },
    { id: 'z5', x: 1666, y: 54, w: 234, h: 964, label: '5 · REALTIME & $0 OPS' }
  ],

  /* ==================== 14 ILLUSTRATED 2.5D SYSTEM DESIGN OBJECTS ==================== */
  NODES: [
    // LANE 1 — SOLO CLINIC DEVICES (x = 157)
    {
      id: 'patient_app', zone: 'z1', symbol: 'phone_browser', x: 157, y: 218, w: 220, h: 178, color: 'orange',
      title: 'Patient Portal (24/7)',
      sub: 'Pick Issue + Open Slot',
      badge: 'PATIENT APP',
      spec: {
        role: { en: '24/7 Patient Web & Mobile Booking Portal', ar: 'بوابة المريض على الهاتف والويب 24/7' },
        goal: { en: 'Patient registers once, chooses their dental problem/treatment, requests a valid free slot, and receives approval, counter-offer, or live ETA.', ar: 'يسجل المريض مرة واحدة، يختار مشكلته السنية، يطلب وقتاً متاحاً، ويتلقى الموافقة أو الوقت البديل أو موعد الدخول الحي.' },
        tools: 'Next.js Static CDN (0 KB DB Egress) · Today-Only WebSocket',
        sqlOrSchema: 'SELECT treatment_id, active_duration_min FROM treatments;\nRPC: request_appointment(patient_id, treatment_id, slot_start, symptom_note)',
        details: {
          en: 'Before seeing slots, the patient selects their dental issue from the clinic catalog (e.g. Checkup, Filling, Root Canal). The portal computes open times using the dentist’s EWMA learned duration, blocks requests immediately if Emergency Freeze is active, and lets the patient accept or decline dentist counter-offers in 1 tap.',
          ar: 'قبل عرض الأوقات، يختار المريض نوع مشكلته السنية من قائمة العيادة. يحسب النظام الأوقات بالمدة المتعلَّمة فعلياً للطبيب، ويُظهر إشعار التجميد فوراً عند الطوارئ، ويتيح قبول أو رفض الوقت البديل بنقرة واحدة.'
        },
        limitNote: { en: 'Static UI loads from CDN (0 KB DB bandwidth). Live sockets open ONLY on the day of the appointment.', ar: 'واجهة الموقع تُحمّل من CDN بصفر استهلاك لرصيد القاعدة، واتصال البث يُفتح في يوم الزيارة فقط.' }
      }
    },
    {
      id: 'dentist_ws', zone: 'z1', symbol: 'workstation', x: 157, y: 525, w: 220, h: 178, color: 'blue',
      title: 'Solo Dentist Chair',
      sub: 'Approve · Treat · Recall',
      badge: '1 SOLO DOCTOR',
      spec: {
        role: { en: 'Single Dentist Owner Dashboard & Chairside Memory', ar: 'لوحة الطبيب الواحد وشاشة كرسي العلاج الفورية' },
        goal: { en: 'Everything for ONE solo dentist: approve/counter-propose bookings, see allergies + 5 counters + Last 3 Visits in <100ms, set Daily Cap, and hit Emergency Freeze.', ar: 'كل شيء لطبيب واحد: قبول أو اقتراح وقت بديل للحجوزات، عرض الحساسية وآخر 3 زيارات في أقل من 100ms، ضبط السقف اليومي، وزر الطوارئ.' },
        tools: 'Next.js Chair UI · Indexed Top-3 Query · dentist:chair Channel',
        sqlOrSchema: 'Chair Read (<100ms): patients(alerts, 5 counters) + last 3 consultations\nFinish Visit -> completed_at - started_at -> EWMA Learner!',
        details: {
          en: 'Strictly designed for ONE dentist (zero multi-doctor clutter). When the dentist taps "Start Visit" and "Finish Visit", the exact elapsed minutes feed the EWMA Duration Learner automatically while incrementing the patient’s permanent attendance counters.',
          ar: 'مصمم بدقة لطبيب واحد فقط بدون تعقيد تعدد الأطباء. عند نقر "بدء العلاج" ثم "إنهاء الزيارة"، تُغذّى الدقائق الفعلية تلقائياً لمحرك تعلّم المدة EWMA وتُحدَّث عدادات المريض الدائمة.'
        },
        limitNote: { en: 'Physical limit = (Work Hours − 45m break) ÷ EWMA Avg Duration. Daily Cap prevents overbooking.', ar: 'الحد الفيزيائي = (ساعات العمل − 45 د راحة) ÷ متوسط مدة العلاج، والسقف اليومي يحمي الجدول من الامتلاء.' }
      }
    },
    {
      id: 'desk_screen', zone: 'z1', symbol: 'tablet_desk', x: 157, y: 845, w: 220, h: 178, color: 'green',
      title: 'Reception Desk',
      sub: 'Optional Check-In Tablet',
      badge: 'OPTIONAL DESK',
      spec: {
        role: { en: 'Optional Receptionist Check-In & Waiting Room Screen', ar: 'شاشة الاستقبال الاختيارية وتسجيل الوصول' },
        goal: { en: 'Marks arrived patients into Today Live Queue with 1 tap and answers walk-ins — strictly without access to private clinical diagnoses.', ar: 'تنقل المريض الواصل إلى طابور اليوم بنقرة واحدة دون أي صلاحية لقراءة التشخيصات السرية.' },
        tools: 'Next.js Tablet View · 400ms Debounced Search · clinic:queue',
        sqlOrSchema: 'RLS: receptionist -> READ/UPDATE appointments.status, DENIED consultations',
        details: {
          en: 'A solo dentist can run completely alone OR add 1 receptionist screen. The screen stays open all day over 1 idle WebSocket (0 polling), checks patients in, and displays live ETA shifts.',
          ar: 'يمكن للطبيب العمل وحده تماماً أو إضافة شاشة استقبال واحدة تبقى مفتوحة طوال اليوم عبر اتصال WebSocket واحد بصفر طلبات متكررة.'
        },
        limitNote: { en: 'Uses only 1 WebSocket connection and 0 polling requests while idle.', ar: 'تستهلك اتصالاً واحداً فقط وصفر طلبات Polling أثناء السكون.' }
      }
    },

    // LANE 2 — EDGE CACHE & SECURITY SHIELD (x = 491)
    {
      id: 'cache_chip', zone: 'z2', symbol: 'cache_chip', x: 491, y: 340, w: 220, h: 184, color: 'green',
      title: 'RAM Cache + 400ms',
      sub: 'TanStack (-70% Reads)',
      badge: 'BANDWIDTH SHIELD',
      spec: {
        role: { en: 'Client RAM Cache, 400ms Search Debounce & Keyset Paging', ar: 'كاش الذاكرة، تأخير البحث 400ms والترقيم السريع' },
        goal: { en: 'Protects the fixed 5 GB/month bandwidth & 500 MB RAM budget by eliminating ~70% of redundant reads.', ar: 'يحمي رصيد النقل الثابت 5GB شهرياً وذاكرة 500MB عبر إلغاء ~70% من الاستعلامات المكررة.' },
        tools: '@tanstack/react-query (staleTime 60s–5m) · 400ms Debounce · Keyset Cursor',
        sqlOrSchema: 'WHERE (start_time, id) < ($1, $2) ORDER BY start_time DESC LIMIT 25',
        details: {
          en: 'Caches treatment lists, daily schedules, and patient summaries locally in browser RAM. Invalidated surgically ONLY when a Scoped Broadcast signal arrives. Typing a patient name fires 1 SQL query instead of 5.',
          ar: 'يخزن قائمة العلاجات والجداول وملخصات المرضى في ذاكرة المتصفح ولا يعيد الجلب إلا عند وصول إشعار بث لحظي. البحث يرسل استعلاماً واحداً بدلاً من خمسة.'
        },
        limitNote: { en: 'CRITICAL for fixed 5 GB bandwidth: turning this OFF multiplies reads & egress to 5x!', ar: 'أساسي لحماية سقف 5GB الثابت: تعطيله يضاعف الطلبات والنقل إلى 5 أضعاف فوراً!' }
      }
    },
    {
      id: 'shield_gate', zone: 'z2', symbol: 'shield_gate', x: 491, y: 710, w: 220, h: 184, color: 'yellow',
      title: 'Auth & Privacy Shield',
      sub: 'JWT + PostgreSQL RLS',
      badge: 'KERNEL SECURITY',
      spec: {
        role: { en: 'Supabase Auth JWT + PostgreSQL Row-Level Security Gate', ar: 'بوابة المصادقة JWT وجدار خصوصية PostgreSQL RLS' },
        goal: { en: 'Guarantees patients only ever read their own records, receptionists never read clinical diagnoses, and only the solo dentist writes treatments.', ar: 'يضمن أن كل مريض يرى ملفه فقط، والاستقبال لا يرى التشخيص الطبي، والطبيب وحده يكتب السجلات.' },
        tools: 'Supabase Auth (50k MAU) · InitPlan (SELECT auth.uid()) RLS',
        sqlOrSchema: 'CREATE POLICY patient_own ON appointments\n  USING (patient_id = (SELECT id FROM patients WHERE auth_user_id = (SELECT auth.uid())));',
        details: {
          en: 'Three clean solo-clinic roles: `dentist` (owner), optional `receptionist`, and `patient`. Wrapping auth calls in `(SELECT auth.uid())` gives InitPlan performance with zero per-row penalty.',
          ar: 'ثلاثة أدوار بسيطة لعيادة الطبيب الواحد: الطبيب المالك، الاستقبال (اختياري)، والمريض. تغليف auth.uid() داخل SELECT يلغي أي بطء إضافي.'
        },
        limitNote: { en: 'Even 400 bookings/day uses ≤ 12,000 MAU — comfortably below the 50,000 MAU ceiling.', ar: 'حتى 400 طلب يومياً يستهلك أقل من 12,000 مستخدم نشط شهرياً مقابل حد 50,000.' }
      }
    },

    // LANE 3 — SMART SCHEDULING, APPROVAL, EWMA, EMERGENCY & QUEUE (x = 816 & x = 1176 -> 140px inner corridor!)
    {
      id: 'api_server', zone: 'z3', symbol: 'server_rack', x: 816, y: 218, w: 220, h: 178, color: 'yellow',
      title: 'Slot & Daily Cap API',
      sub: 'Work Hours + Cap Lock',
      badge: 'CAP + SLOT API',
      spec: {
        role: { en: 'Automated Open-Slot Generator & Atomic Daily Cap Enforcer', ar: 'مولّد الأوقات المتاحة وحارس السقف اليومي للمرضى' },
        goal: { en: 'Computes real open slots from solo work hours, breaks, planned days-off, EWMA durations, and enforces `max_patients_per_day` atomically.', ar: 'يحسب الأوقات الفارغة بدقة من ساعات العمل والراحات والإجازات والمدد المتعلَّمة، ويمنع تجاوز السقف اليومي ذرياً.' },
        tools: 'PL/pgSQL request_appointment() · pg_advisory_xact_lock(date)',
        sqlOrSchema: 'PERFORM pg_advisory_xact_lock(hashtext(p_day::text));\nIF booking_frozen THEN RAISE EXCEPTION \'CLINIC_FROZEN\'; END IF;\nIF active_count >= max_patients_per_day THEN RAISE EXCEPTION \'DAILY_CAP_REACHED\'; END IF;',
        details: {
          en: 'Checks `dentist_settings.booking_frozen`, planned `calendar_overrides` (days off), and locks the calendar day with `pg_advisory_xact_lock` so concurrent requests can never surpass `max_patients_per_day` or collide on the same time slot.',
          ar: 'يتحقق أولاً من عدم تجميد العيادة ومن أيام الإجازة المخططة، ثم يقفل اليوم بقفل pg_advisory_xact_lock حتى يستحيل تجاوز السقف اليومي أو حدوث تعارض.'
        },
        limitNote: { en: 'Uses Transaction Pooler so burst requests never exhaust the ~60 direct PostgreSQL connections.', ar: 'يعمل عبر Transaction Pooler حتى لا تستنزف الذروات الـ 60 اتصالاً المباشر.' }
      }
    },
    {
      id: 'approval_gate', zone: 'z3', symbol: 'approval_gate', x: 816, y: 525, w: 220, h: 180, color: 'purple',
      title: 'Approval & Counter-Offer',
      sub: 'Accept · Swap · Decline',
      badge: 'DOCTOR GATE',
      spec: {
        role: { en: 'Doctor Approval & Atomic Counter-Proposal Workflow', ar: 'بوابة موافقة الطبيب واقتراح وقت بديل ذرياً' },
        goal: { en: 'Gives the solo dentist full control over every incoming request: Accept (`confirmed`), Propose Another Free Slot (`counter_proposed`), or Decline (`rejected`).', ar: 'تمنح الطبيب تحكماً كاملاً بكل طلب: قبول فوري، اقتراح وقت متاح آخر بتبديل ذري في معاملة واحدة، أو رفض وتحرير الوقت.' },
        tools: 'accept_appointment() · counter_propose_appointment() · decline_appointment()',
        sqlOrSchema: 'pending_approval (GiST Held) -> confirmed | rejected (Released)\n  | counter_proposed (Atomic Release Old + Lock New Slot) -> Patient Accepts!',
        details: {
          en: 'When a patient submits a request, `btree_gist` holds the requested slot so nobody else steals it while pending. If the dentist prefers a different open time, `counter_propose_appointment()` atomically swaps the slot lock in 1 transaction and notifies the patient instantly.',
          ar: 'يحجز القفل GiST الوقت المطلوب مؤقتاً حتى يراجعه الطبيب. وإذا اقترح الطبيب وقتاً متاحاً آخر، تُحرر الدالة الوقت القديم وتقفل الجديد في معاملة ذرية واحدة وتبلغ المريض فوراً.'
        },
        limitNote: { en: 'Atomic slot swap guarantees zero double-booking even if two requests compete for the counter-offered time.', ar: 'التبديل الذري يضمن استحالة التداخل حتى لو تنافس طلبان على الوقت البديل المقترح.' }
      }
    },
    {
      id: 'emergency_switch', zone: 'z3', symbol: 'emergency_switch', x: 816, y: 845, w: 220, h: 178, color: 'red',
      title: 'Emergency Freeze Switch',
      sub: 'Freeze -> Priority Shift',
      badge: 'PAUSE / RESUME',
      spec: {
        role: { en: '1-Click 🚨 Emergency Freeze & Priority Auto-Reschedule Engine', ar: 'زر 🚨 تجميد الطوارئ ومحرك الترحيل التلقائي حسب الأولوية' },
        goal: { en: 'Lets the solo dentist pause the clinic immediately during any personal/family emergency — freezing all new bookings and auto-shifting paused patients in exact priority order when he returns.', ar: 'يمكّن الطبيب من إيقاف العيادة بضغطة زر عند أي طارئ، تجميد كل الحجوزات الجديدة، ثم ترحيل المرضى تلقائياً حسب أولويتهم عند العودة.' },
        tools: 'trigger_emergency_freeze() · resume_from_emergency(p_resume_at)',
        sqlOrSchema: 'PHASE 1: booking_frozen=TRUE; status=\'paused_by_emergency\' (ORDER BY original_start_time)\nPHASE 2: Resume -> Cascade earliest open slots respecting Daily Cap + EWMA + GiST!',
        details: {
          en: 'Phase 1 freezes all new online bookings and alerts affected patients: "Clinic paused — your priority spot is saved; no new time is issued until the dentist returns." Phase 2 (when dentist clicks ✅ Resume) atomically places every paused visit into the earliest valid open slot, marks confirmed, and sends a 1-tap "Need another time?" option.',
          ar: 'المرحلة 1 تجمد الحجوزات الجديدة وتطمئن المرضى بحفظ أولويتهم دون منح وقت عشوائي. المرحلة 2 عند ضغط "✅ استئناف العمل" توزعهم ذرياً على أقرب أوقات صالحة مع احترام السقف اليومي والمدد المتعلَّمة وإشعار فوري.'
        },
        limitNote: { en: 'Test live by clicking Controls -> Emergency Switch or Scenario #5 above!', ar: 'جرّبه الآن من لوحة التحكم ← مفتاح الطوارئ أو من السيناريو رقم 5 بالأعلى!' }
      }
    },
    {
      id: 'ewma_learner', zone: 'z3', symbol: 'brain_learner', x: 1176, y: 340, w: 220, h: 184, color: 'blue',
      title: 'Adaptive Duration AI',
      sub: 'EWMA Learns Your Speed',
      badge: 'SELF-LEARNING',
      spec: {
        role: { en: 'Self-Learning Treatment Duration Engine (EWMA · O(1))', ar: 'محرك تعلّم مدد العلاجات الذاتي (EWMA · O(1))' },
        goal: { en: 'Learns this exact solo dentist’s real speed per dental procedure from completed visits so future slots and live ETAs stay eerily accurate.', ar: 'يتعلّم السرعة الحقيقية لهذا الطبيب في كل نوع علاج من الزيارات المكتملة ليجعل المواعيد وأوقات الانتظار دقيقة تلقائياً.' },
        tools: 'treatments(initial_duration_min, learned_avg_min, completed_samples) · Trigger',
        sqlOrSchema: 'actual = EXTRACT(EPOCH FROM (completed_at - started_at))/60\nIF actual BETWEEN 3 AND 2.5*old THEN\n  learned_avg = 0.80 * old + 0.20 * actual; -- O(1), 0 extra rows!',
        details: {
          en: 'Starts from the dentist’s initial seed estimate (`initial_duration_min`). Uses exact running mean for visits 1–10, then Exponential Weighted Moving Average (`0.80·old + 0.20·actual`) with outlier clamping (`< 3m` or `> 2.5×`). Rounds up to 5-min slot blocks once `completed_samples >= 5`.',
          ar: 'يبدأ بالتقدير الأولي الذي يضعه الطبيب، ويحسب المتوسط الدقيق لأول 10 زيارات ثم المتوسط المتحرك الأسي (80% قديم + 20% فعلي) مع تجاهل القيم الشاذة، ويقرّب لأقرب 5 دقائق بعد 5 زيارات مكتملة.'
        },
        limitNote: { en: 'O(1) constant time & 0 extra storage rows — costs 0 bytes on your 500 MB database disk!', ar: 'يعمل بزمن ثابت O(1) وصفر صفوف إضافية — لا يستهلك بايتاً واحداً من قرص 500MB!' }
      }
    },
    {
      id: 'queue_pipe', zone: 'z3', symbol: 'queue_pipe', x: 1176, y: 710, w: 220, h: 184, color: 'green',
      title: 'Today Live Queue Pipe',
      sub: 'Today Only · Dynamic ETA',
      badge: 'LIVE QUEUE + ETA',
      spec: {
        role: { en: 'Today-Only Live Waiting Queue & EWMA-Powered Dynamic ETA', ar: 'طابور الانتظار الحي لليوم فقط وحساب ETA المتكيّف' },
        goal: { en: 'Strictly separated from Days 2–30 bookings — tracks patients in real time and shifts ETAs automatically whenever a visit runs early or long.', ar: 'مفصول تماماً عن حجوزات الأيام القادمة — يحسب وقت الانتظار الفعلي بالمدد المتعلَّمة وينبه المرضى قبل مغادرة المنزل.' },
        tools: 'Partial Index WHERE status IN (arrived,waiting,in_consultation) · EWMA ETA',
        sqlOrSchema: 'ETA(patient_k) = Remaining(in_chair) + SUM(EWMA active_duration_min of patients 1..k-1)',
        details: {
          en: 'Tracks `confirmed -> arrived -> waiting -> in_consultation -> completed / absent`. Uses the dentist’s EWMA learned duration for every waiting patient ahead so the "Leave Home Now" push notification arrives at the right minute.',
          ar: 'يتابع حالات اليوم لحظياً ويجمع المدة المتعلَّمة (EWMA) لكل مريض متقدم في الطابور لإرسال تنبيه "غادر المنزل الآن" في الوقت المثالي.'
        },
        limitNote: { en: 'Keeping future-week patients OFF this pipe keeps WebSocket sockets ~85% below the 200 ceiling!', ar: 'إبقاء حجوزات الأيام القادمة خارج هذا الأنبوب يبقي اتصالات البث أقل بـ 85% من حد 200!' }
      }
    },

    // LANE 4 — POSTGRESQL & OBJECT VAULT (FIXED HARDWARE) (x = 1488)
    {
      id: 'pg_db', zone: 'z4', symbol: 'db_cylinder', x: 1488, y: 340, w: 212, h: 214, color: 'purple',
      title: 'PostgreSQL Core',
      sub: '500 MB Disk · GiST Lock',
      badge: '500MB · 500MB RAM',
      spec: {
        role: { en: 'Solo-Dentist PostgreSQL Core (6 Tables + GiST Non-Overlap Lock)', ar: 'قلب قاعدة البيانات PostgreSQL (6 جداول + قفل GiST)' },
        goal: { en: 'Physically prevents double-bookings (`btree_gist`), enforces Daily Cap (`pg_advisory_xact_lock`), stores EWMA stats, and keeps Last 3 visits hot in <100ms.', ar: 'يمنع التداخل فيزيائياً (GiST)، يفرض السقف اليومي، يحفظ متوسطات EWMA، ويبقي آخر 3 زيارات ساخنة في أقل من 100ms.' },
        tools: '500 MB Disk · 500 MB RAM · 2 Shared ARM vCPU · Transaction Pooler (60 direct)',
        sqlOrSchema: '6 Solo Tables (NO multi-doctor table!):\n1. dentist_settings (1 row: hours, daily cap, booking_frozen)\n2. calendar_overrides (days off, special cap)\n3. treatments (initial_min, learned_avg_min, samples)\n4. patients (alerts + 5 lifetime counters = 20 bytes)\n5. appointments (EXCLUDE USING gist tstzrange \'[)\' WITH &&)\n6. consultations (hot Last 3 window)',
        details: {
          en: 'All 6 tables are streamlined for 1 solo dentist. Single-chair GiST exclusion guarantees 0% overlapping bookings even if 100 patients click the exact same millisecond. Keep-Last-3 pruning keeps hot disk cleanly under 500 MB for 3+ years.',
          ar: 'ستة جداول نظيفة ومخصصة لطبيب واحد فقط. قيد GiST يضمن صفر تداخل حتى مع 100 نقرة في نفس الميلي ثانية، وسياسة آخر 3 زيارات تبقي القاعدة تحت 500MB لسنوات.'
        },
        limitNote: { en: 'Hard Physical Ceiling: 500 MB Disk (keep hot data ≤ 350 MB) & 500 MB RAM. Keep-Last-3 + Cache are mandatory.', ar: 'السقف الفيزيائي الثابت: قرص 500MB (الآمن ≤ 350MB) وذاكرة 500MB — سياسة آخر 3 والكاش ضروريان.' }
      }
    },
    {
      id: 'storage_vault', zone: 'z4', symbol: 'storage_bucket', x: 1488, y: 740, w: 212, h: 184, color: 'orange',
      title: 'Object Vault (1 GB)',
      sub: 'Text 0 GB · Cold Archive',
      badge: '1 GB HARD CAP',
      spec: {
        role: { en: '1 GB Fixed Object Storage Vault & Compressed Cold Archive', ar: 'مخزن الملفات الثابت (1 GB) والأرشيف البارد المضغوط' },
        goal: { en: 'Holds gzip-compressed historical clinical archives (#4+ visits) while keeping raw dental X-rays off the 1 GB cloud budget.', ar: 'يحفظ الأرشيف الطبي المضغوط للزيارات الأقدم من 3 مع إبقاء صور الأشعة الثقيلة خارج رصيد 1GB.' },
        tools: '1 GB Object Storage · Gzip JSON Archive · Offline Local X-Rays',
        sqlOrSchema: 'Text-only + Gzip Archive: ~0.02 GB/yr (2% of 1 GB!)\nRaw 2 MB X-Rays: ~17.8 GB/yr -> fills 1 GB vault in ~20 days!',
        details: {
          en: 'On a strict 1 GB storage + 5 GB bandwidth hardware budget, dental X-rays must stay offline on the clinic workstation (or external drive), while PostgreSQL stores text notes, tooth numbers, and diagnoses (0 KB file bloat!).',
          ar: 'ضمن ميزانية 1GB تخزين و5GB نقل، تبقى صور الأشعة الثقيلة محلياً في حاسوب العيادة، بينما تحفظ القاعدة النصوص وأرقام الأسنان والتشخيص بحجم شبه صفري.'
        },
        limitNote: { en: 'Try switching "Medical Files" to Raw X-Rays (2 MB) to watch the 1 GB Vault turn crimson!', ar: 'جرّب تحويل خيار الملفات إلى "أشعة 2MB" لترى كيف يمتلئ مخزن 1GB خلال أيام!' }
      }
    },

    // LANE 5 — REALTIME BROADCAST & $0 AUTOMATION (x = 1783)
    {
      id: 'rt_tower', zone: 'z5', symbol: 'broadcast_tower', x: 1783, y: 340, w: 202, h: 196, color: 'green',
      title: 'Broadcast Tower',
      sub: '200 Socks · 2M Msgs',
      badge: 'SCOPED SIGNAL',
      spec: {
        role: { en: 'Scoped Realtime Broadcast Tower (200 Sockets · 2M Msgs/mo)', ar: 'برج البث اللحظي الموجّه (200 اتصال · 2M رسالة/شهر)' },
        goal: { en: 'Pushes instant <300ms updates for approvals, counter-offers, live queue shifts, and Emergency Freeze alerts with zero polling.', ar: 'يبث تحديثات الموافقة والوقت البديل والطابور وحالة الطوارئ في أقل من 300ms بصفر Polling.' },
        tools: 'clinic:queue · dentist:chair · patient:{id}:status (3 recipients/ev)',
        sqlOrSchema: 'Broadcast Payload (~180 B): { event: "COUNTER_OFFER" | "ETA_SHIFT" | "EMERGENCY_FREEZE" }',
        details: {
          en: 'Sends tiny invalidation events ONLY to the Solo Dentist + optional Reception Desk + the 1 affected patient (3 recipients/event instead of 80+!). Never transmits raw medical notes over WebSockets.',
          ar: 'يرسل إشارات خفيفة جداً فقط للطبيب والاستقبال والمريض المعني (3 مستقبلين بدل 80+)، ولا يبث أي بيانات طبية حساسة أبداً.'
        },
        limitNote: { en: 'Fixed Ceilings: 200 concurrent sockets & 2,000,000 msgs/mo. Scoped + Today-Only keeps usage <15%!', ar: 'السقف الثابت: 200 اتصال و2M رسالة/شهر. البث الموجّه + مرضى اليوم يبقون الاستهلاك تحت 15%!' }
      }
    },
    {
      id: 'cron_worker', zone: 'z5', symbol: 'cron_worker', x: 1783, y: 740, w: 202, h: 184, color: 'blue',
      title: 'Cron & $0 Automation',
      sub: 'Last-3 · Ping · pg_dump',
      badge: '500K / MO · $0',
      spec: {
        role: { en: 'pg_cron + $0 GitHub Actions Keep-Alive, Backups & Reminders', ar: 'مهام pg_cron وأتمتة $0 لمنع السبات والنسخ الاحتياطي' },
        goal: { en: 'Solves the 2 operational limits of fixed $0 hosting automatically: daily keep-alive ping (no 7-day sleep) + nightly encrypted `pg_dump` backup + Keep-Last-3 pruning.', ar: 'يحل قيدي الخادم المجاني بـ $0: نبضة يومية تمنع سبات الـ 7 أيام + نسخ pg_dump مشفر ليلاً + تنظيف آخر 3 زيارات + التذكيرات.' },
        tools: 'pg_cron (02:00 AM) · Edge Reminders (500k/mo) · GitHub Actions ($0)',
        sqlOrSchema: '0 2 * * * -> prune_keep_last_3() (-85% old rows)\n0 3 * * * -> GitHub Actions: pg_dump | gpg -> Private Backup\n0 6 * * * -> GitHub Actions: SELECT 1 health ping (Prevents 7d pause!)',
        details: {
          en: 'Runs nightly Keep-Last-3 archive/pruning, sends 24h booking & "Leave Home Now" reminders (~8,760 calls/mo vs 500,000 ceiling), and executes free GitHub Actions jobs for zero-sleep uptime and encrypted external backups.',
          ar: 'يشغل تنظيف آخر 3 زيارات ليلاً، ويرسل تذكيرات المواعيد (أقل من 2% من سقف 500k)، وينفذ مهام GitHub Actions مجاناً لمنع السبات وحفظ نسخ مشفرة خارجياً.'
        },
        limitNote: { en: 'Zero paid plan needed: keep "$0 Keep-Alive + pg_dump" enabled to stay 100% protected!', ar: 'لا حاجة لخطة مدفوعة: إبقاء مهام $0 مفعّلة يحمي العيادة 100%!' }
      }
    }
  ],

  /* ==================== EXPLICIT PORT-TO-PORT ROUTING GRAPH ==================== */
  LINKS: [
    // Lane 1 -> Lane 2 (116px open corridor!)
    { id: 'l_p_cache',  from: 'patient_app', fromPort: 'right',    to: 'cache_chip',       toPort: 'leftTop', style: 'solid',  label: 'Slots / Req',  labelT: 0.45 },
    { id: 'l_p_auth',   from: 'patient_app', fromPort: 'rightBot', to: 'shield_gate',      toPort: 'leftTop', style: 'dashed' },
    { id: 'l_d_cache',  from: 'dentist_ws',  fromPort: 'rightTop', to: 'cache_chip',       toPort: 'leftBot', style: 'solid',  label: 'Chair Cache',  labelT: 0.56 },
    { id: 'l_d_auth',   from: 'dentist_ws',  fromPort: 'rightBot', to: 'shield_gate',      toPort: 'left',    style: 'solid',  label: 'Chair Auth',   labelT: 0.48 },
    { id: 'l_r_auth',   from: 'desk_screen', fromPort: 'right',    to: 'shield_gate',      toPort: 'leftBot', style: 'dashed', label: 'Check-In',     labelT: 0.50 },

    // Lane 2 -> Lane 3A (110px open corridor!)
    { id: 'l_c_api',    from: 'cache_chip',  fromPort: 'rightTop', to: 'api_server',       toPort: 'left',    style: 'solid',  label: 'Cap + Slots',  labelT: 0.48 },
    { id: 'l_c_app',    from: 'cache_chip',  fromPort: 'rightBot', to: 'approval_gate',    toPort: 'leftTop', style: 'solid',  label: 'Review Req',   labelT: 0.52 },
    { id: 'l_s_app',    from: 'shield_gate', fromPort: 'rightTop', to: 'approval_gate',    toPort: 'leftBot', style: 'dashed' },
    { id: 'l_s_emg',    from: 'shield_gate', fromPort: 'rightBot', to: 'emergency_switch', toPort: 'left',    style: 'dashed', label: 'Owner Only',   labelT: 0.50 },

    // Lane 3A <-> Lane 3B (88px horizontal & 140px+ vertical open corridors!)
    { id: 'l_api_app',  from: 'api_server',       fromPort: 'bottom',   to: 'approval_gate', toPort: 'top',     style: 'solid', label: 'GiST Hold',    labelT: 0.50 },
    { id: 'l_ewma_api', from: 'ewma_learner',     fromPort: 'leftTop',  to: 'api_server',    toPort: 'right',   style: 'beat',  label: 'Learned Min',  labelT: 0.50 },
    { id: 'l_app_q',    from: 'approval_gate',    fromPort: 'right',    to: 'queue_pipe',    toPort: 'leftTop', style: 'solid', label: 'Day Queue',    labelT: 0.50 },
    { id: 'l_ewma_q',   from: 'ewma_learner',     fromPort: 'bottom',   to: 'queue_pipe',    toPort: 'top',     style: 'beat',  label: 'Live ETA',     labelT: 0.50 },
    { id: 'l_emg_q',    from: 'emergency_switch', fromPort: 'right',    to: 'queue_pipe',    toPort: 'leftBot', style: 'swap',  label: 'Freeze / Shift', labelT: 0.50 },

    // Lane 3B -> Lane 4 (103px open corridor!)
    { id: 'l_ewma_db',  from: 'ewma_learner', fromPort: 'right',    to: 'pg_db',         toPort: 'leftTop', style: 'solid',  label: 'EWMA O(1)',    labelT: 0.50 },
    { id: 'l_q_db',     from: 'queue_pipe',   fromPort: 'rightTop', to: 'pg_db',         toPort: 'leftBot', style: 'solid',  label: 'Atomic SQL',   labelT: 0.52 },
    { id: 'l_db_vault', from: 'pg_db',        fromPort: 'bottom',   to: 'storage_vault', toPort: 'top',     style: 'dashed', label: 'Archive #4+',  labelT: 0.50 },

    // Lane 4 -> Lane 5 (86px open corridor!)
    { id: 'l_db_rt',    from: 'pg_db',         fromPort: 'rightTop', to: 'rt_tower',    toPort: 'left',    style: 'beat',   label: 'Scoped Ping',  labelT: 0.50 },
    { id: 'l_db_cron',  from: 'pg_db',         fromPort: 'rightBot', to: 'cron_worker', toPort: 'leftTop', style: 'dashed', label: 'Last-3 / Dump', labelT: 0.52 },
    { id: 'l_v_cron',   from: 'storage_vault', fromPort: 'right',    to: 'cron_worker', toPort: 'leftBot', style: 'dashed', label: '$0 Backup',    labelT: 0.50 },

    // Clean Top Return Bus Highway (y = 26 above all 5 lanes — zero crossings!)
    { id: 'l_rt_bus',   from: 'rt_tower',      fromPort: 'top',      to: 'patient_app', toPort: 'top',     style: 'beat',   label: 'Scoped <300ms Push -> Dentist · Desk · Today Patient', busY: 26 }
  ],

  /* ==================== 6 LIVE INTERACTIVE CLINICAL & HARDWARE SCENARIOS ==================== */
  SCENARIOS: [
    {
      id: 'normal',
      icon: '●',
      label: { en: 'Normal Solo Clinic', ar: 'عمل العيادة الطبيعي' },
      banner: {
        en: 'All 14 illustrated hardware units running smoothly on fixed $0 limits: Patient picks treatment -> Doctor approves -> Live Queue -> EWMA learns real speed -> Scoped Broadcast.',
        ar: 'كل الوحدات الـ14 تعمل بسلاسة ضمن حدود الخادم الثابت ($0): المريض يختار العلاج ← الطبيب يوافق ← طابور اليوم ← EWMA يتعلم سرعتك ← بث موجّه.'
      },
      configPatch: { clinicFrozen: false },
      highlightNodes: null,
      packets: [
        { link: 'l_p_cache', kind: 'req', count: 1, speed: 0.45 },
        { link: 'l_c_api',   kind: 'req', count: 1, speed: 0.45 },
        { link: 'l_api_app', kind: 'write', count: 1, speed: 0.45 },
        { link: 'l_app_q',   kind: 'back', count: 1, speed: 0.45 },
        { link: 'l_ewma_api',kind: 'write', count: 1, speed: 0.38 },
        { link: 'l_q_db',    kind: 'write', count: 1, speed: 0.45 },
        { link: 'l_db_rt',   kind: 'back', count: 2, speed: 0.48 },
        { link: 'l_rt_bus',  kind: 'back', count: 2, speed: 0.24 },
        { link: 'l_db_cron', kind: 'write', count: 1, speed: 0.30 }
      ]
    },
    {
      id: 'counter_offer',
      icon: '🔄',
      label: { en: 'Doctor Counter-Proposes', ar: 'اقتراح الطبيب لوقت بديل' },
      banner: {
        en: 'Patient requests 16:00 (held via GiST) -> Dentist taps "Propose 10:30" -> PostgreSQL atomically releases 16:00 & locks 10:30 -> Scoped Broadcast alerts Patient to 1-tap Confirm!',
        ar: 'المريض يطلب 16:00 (محجوز بـ GiST) ← الطبيب يقترح 10:30 ← PostgreSQL يحرر 16:00 ويقفل 10:30 ذرياً ← إشعار فوري للمريض للتأكيد بنقرة!'
      },
      configPatch: { clinicFrozen: false },
      highlightNodes: ['patient_app', 'dentist_ws', 'cache_chip', 'api_server', 'approval_gate', 'queue_pipe', 'pg_db', 'rt_tower'],
      packets: [
        { link: 'l_p_cache', kind: 'req', count: 2, speed: 0.50 },
        { link: 'l_c_api',   kind: 'req', count: 2, speed: 0.50 },
        { link: 'l_d_cache', kind: 'swap', count: 2, speed: 0.48 },
        { link: 'l_c_app',   kind: 'swap', count: 2, speed: 0.48 },
        { link: 'l_app_q',   kind: 'swap', count: 2, speed: 0.48 },
        { link: 'l_q_db',    kind: 'write', count: 2, speed: 0.48 },
        { link: 'l_db_rt',   kind: 'back', count: 2, speed: 0.54 }
      ]
    },
    {
      id: 'race100',
      icon: '⚡',
      label: { en: '100 Click Same Slot', ar: '100 ضغطة على نفس الوقت' },
      banner: {
        en: '100 patients click 10:00 AM at the exact same millisecond: pg_advisory_xact_lock checks Daily Cap + PostgreSQL btree_gist locks 1 winner (pending_approval) and rejects 99 with HTTP 409!',
        ar: '100 مريض يضغطون على 10:00 في نفس الميلي ثانية: القفل يتحقق من السقف اليومي وbtree_gist يحجز لفائز واحد فقط ويرفض 99 برمز 409!'
      },
      configPatch: { clinicFrozen: false },
      highlightNodes: ['patient_app', 'cache_chip', 'api_server', 'approval_gate', 'queue_pipe', 'pg_db'],
      packets: [
        { link: 'l_p_cache', kind: 'req', count: 4, speed: 0.72 },
        { link: 'l_c_api',   kind: 'req', count: 4, speed: 0.72 },
        { link: 'l_api_app', kind: 'write', count: 1, speed: 0.52 },
        { link: 'l_c_api',   kind: 'kill', count: 4, speed: 0.78, bounce: true }
      ]
    },
    {
      id: 'ewma_learn',
      icon: '🧠',
      label: { en: 'EWMA Duration Learning', ar: 'تعلّم مدة العلاج (EWMA)' },
      banner: {
        en: 'Root Canal finishes in 38m vs initial 30m -> EWMA updates learned_avg_min = 0.80×30 + 0.20×38 = 31.6m -> Slot Engine rounds to 35m & Today Live Queue ETAs auto-calibrate in O(1)!',
        ar: 'علاج عصب استغرق 38 د بدل 30 د ← EWMA يحدث المتوسط (0.8×30 + 0.2×38 = 31.6 د) ← المواعيد القادمة وطابور اليوم يتكيّفان تلقائياً بزمن O(1)!'
      },
      configPatch: { clinicFrozen: false, learnedDurationMin: 20 },
      highlightNodes: ['dentist_ws', 'shield_gate', 'ewma_learner', 'api_server', 'queue_pipe', 'pg_db', 'rt_tower'],
      packets: [
        { link: 'l_d_auth',   kind: 'write', count: 2, speed: 0.48 },
        { link: 'l_ewma_db',  kind: 'write', count: 2, speed: 0.50 },
        { link: 'l_ewma_api', kind: 'back', count: 2, speed: 0.50 },
        { link: 'l_ewma_q',   kind: 'back', count: 2, speed: 0.50 },
        { link: 'l_q_db',     kind: 'write', count: 1, speed: 0.46 },
        { link: 'l_db_rt',    kind: 'back', count: 2, speed: 0.50 }
      ]
    },
    {
      id: 'emergency',
      icon: '🚨',
      label: { en: 'Emergency Freeze -> Resume', ar: 'تجميد الطوارئ ← الترحيل' },
      banner: {
        en: '🚨 EMERGENCY ACTIVE: Dentist tapped Pause -> ALL new bookings blocked immediately, uncompleted visits moved to Priority Hold Queue (no new time yet). Click "✅ Resume Work" in Limits panel to auto-shift!',
        ar: '🚨 وضع الطوارئ مفعّل: تم تجميد الحجوزات الجديدة فوراً ونقل المرضى المتبقين لقائمة الأولوية بلا وقت جديد بعد. اضغط "✅ استئناف العمل" لترحيلهم تلقائياً!'
      },
      configPatch: { clinicFrozen: true },
      highlightNodes: ['patient_app', 'dentist_ws', 'shield_gate', 'cache_chip', 'api_server', 'emergency_switch', 'queue_pipe', 'pg_db', 'rt_tower'],
      packets: [
        { link: 'l_p_cache', kind: 'kill', count: 3, speed: 0.72, bounce: true },
        { link: 'l_s_emg',   kind: 'kill', count: 2, speed: 0.55 },
        { link: 'l_emg_q',   kind: 'swap', count: 3, speed: 0.48 },
        { link: 'l_q_db',    kind: 'swap', count: 2, speed: 0.46 },
        { link: 'l_db_rt',   kind: 'back', count: 2, speed: 0.50 }
      ]
    },
    {
      id: 'stress',
      icon: '🔥',
      label: { en: 'Hardware Limit Stress', ar: 'اختبار ضغط حدود العتاد' },
      banner: {
        en: '🔥 STRESS TEST: Cache OFF + Global Broadcast + All-Browsers Sockets + Keep ALL History + Raw 2 MB X-Rays + 45 pts/day -> Watch exact fixed hardware units glow RED & apply $0 fixes!',
        ar: '🔥 اختبار الضغط: تعطيل الكاش + بث عام + كل المتصفحين + حفظ الكل + أشعة 2MB + 45 مريضاً ← شاهد أي وحدات عتاد تنهار وطبّق الحلول الهندسية ($0)!'
      },
      configPatch: {
        clinicFrozen: false,
        maxPatientsPerDay: 45,
        bookingsPerDay: 240,
        onlinePatients: 220,
        learnedDurationMin: 16,
        cacheShield: false,
        realtimeScope: 'global',
        socketPolicy: 'all_browsers',
        retention: 'keep_all',
        filesMode: 'xrays',
        zeroCostOps: false
      },
      highlightNodes: null,
      packets: [
        { link: 'l_p_cache',  kind: 'kill', count: 4, speed: 0.85 },
        { link: 'l_c_api',    kind: 'kill', count: 3, speed: 0.85 },
        { link: 'l_q_db',     kind: 'kill', count: 3, speed: 0.85 },
        { link: 'l_db_vault', kind: 'kill', count: 3, speed: 0.82 },
        { link: 'l_db_rt',    kind: 'kill', count: 4, speed: 0.90 }
      ]
    }
  ]
};
