/* ==========================================================================
   Solo Dentist Clinic Smart Management System — Fixed Hardware Physics Engine
   Strictly 1 Solo Dentist (1 Chair, 1 Calendar) running on Fixed Disposable
   Server Hardware Limits (500 MB Disk · 500 MB RAM · 5 GB Egress · 1 GB Vault
   · 200 Sockets · 2M RT Msgs · 500k Compute · 50k MAU). Zero paid upsells.
   Matches `simulations/capacity_simulation.py` 1:1.
   ========================================================================== */

window.ClinicSimulator = (function () {
  const FIXED_HARDWARE = {
    label: {
      en: 'Fixed Hardware ($0 Budget)',
      ar: 'عتاد خادم ثابت (ميزانية $0)'
    },
    dbDiskMb: 500,          // Hard DB disk cap (350 MB safe working zone)
    dbSafeMb: 350,
    ramMb: 500,             // 500 MB RAM · 2 Shared ARM vCPU · ~60 direct conns
    vcpu: '2 Shared ARM',
    directConns: 60,
    egressGb: 5.0,          // 5 GB / month dynamic API bandwidth (static CDN = 0 KB)
    storageGb: 1.0,         // 1 GB object file storage
    rtConns: 200,           // 200 peak concurrent WebSocket sockets
    rtMsgsMo: 2_000_000,    // 2,000,000 Realtime messages / month
    computeCallsMo: 500_000,// 500,000 edge/serverless compute calls / month
    mau: 50_000,            // 50,000 Monthly Active Users
    idleSleepDays: 7        // Solved at $0 via daily GitHub Actions health ping
  };

  const DEFAULT_CONFIG = {
    maxPatientsPerDay: 25,     // 10..70 (Solo dentist daily patient cap!)
    bookingsPerDay: 120,       // 10..400 (24/7 requests incl. pending/counter/cancelled)
    onlinePatients: 80,        // 5..250 (peak concurrent browsers)
    workHours: 10,             // 4..14 (single solo dentist workday minus 45m break)
    learnedDurationMin: 15,    // 8..45 (EWMA self-learned avg visit duration)
    patientBase: 10000,        // 1000..25000 (Keep-Last-3 benchmark population)
    clinicFrozen: false,       // false = ACTIVE | true = EMERGENCY FROZEN (Priority Hold)
    trafficMode: 'heavy',      // 'normal' (1.5x) | 'heavy' (3.0x safety margin)
    cacheShield: true,         // true (TanStack Query + 400ms Debounce) | false (5x storm)
    realtimeScope: 'scoped',   // 'scoped' (dentist + desk + 1 pt = 3) | 'global' (all!)
    socketPolicy: 'today_only',// 'today_only' (today queue only) | 'all_browsers'
    retention: 'keep3_archive',// 'keep3_archive' | 'keep3_delete' | 'keep_all'
    filesMode: 'none',         // 'none' (0 KB) | 'compressed' (100 KB) | 'xrays' (2 MB)
    zeroCostOps: true          // true ($0 Daily Ping + Nightly Encrypted pg_dump) | false
  };

  function clamp(n, min, max) {
    return Math.max(min, Math.min(max, n));
  }

  function levelFromPct(pct) {
    if (pct >= 95) return 'bad';
    if (pct >= 70) return 'warn';
    return 'good';
  }

  /**
   * Adaptive Treatment Duration EWMA Learner (O(1) per completed visit).
   * - Samples 1..10: exact running mean
   * - Samples >10:   0.80 * oldAvg + 0.20 * actualMin
   * - Outlier guard: ignores < 3 min or > 2.5x current average
   * - Slot duration: rounded UP to nearest 5 min (after >= 5 samples)
   */
  function computeEwmaStep(oldAvg, actualMin, completedSamples) {
    if (actualMin < 3 || actualMin > oldAvg * 2.5) {
      return {
        ignoredOutlier: true,
        nextAvg: oldAvg,
        nextSamples: completedSamples,
        slotMinutes: Math.ceil(oldAvg / 5) * 5
      };
    }
    const nextSamples = completedSamples + 1;
    const nextAvg = nextSamples <= 10
      ? ((oldAvg * completedSamples) + actualMin) / nextSamples
      : (0.80 * oldAvg) + (0.20 * actualMin);
    return {
      ignoredOutlier: false,
      nextAvg: Number(nextAvg.toFixed(1)),
      nextSamples,
      slotMinutes: Math.ceil(nextAvg / 5) * 5
    };
  }

  function simulate(cfg) {
    const hw = FIXED_HARDWARE;
    const daysMo = 30;
    const daysYr = 365;
    const staffScreens = 2; // 1 Solo Dentist Chair + 1 optional Reception Desk

    // 1. Solo Dentist Chair Capacity & Daily Cap Physics
    const totalWorkMins = cfg.workHours * 60;
    const breakMins = 45; // sterilization & lunch window
    const usableMins = Math.max(60, totalWorkMins - breakMins);
    const requiredMins = cfg.maxPatientsPerDay * cfg.learnedDurationMin;
    const chairUtilPct = (requiredMins / usableMins) * 100;
    const maxSafePatientsForDay = Math.max(1, Math.floor((usableMins * 0.90) / Math.max(5, cfg.learnedDurationMin)));

    // Emergency Freeze state: blocks new bookings & holds remaining visits in priority queue
    const emergencyPausedCount = cfg.clinicFrozen ? Math.max(4, Math.round(cfg.maxPatientsPerDay * 0.65)) : 0;

    // 2. Daily Logical Backend Actions & Dynamic JSON Bandwidth (Static CDN shell = 0 KB)
    const bScale = cfg.bookingsPerDay / 120;
    const tScale = cfg.maxPatientsPerDay / 25;

    // Patient requests (120/day baseline):
    // Static shell (0 KB), auth (3 KB), catalog+slots (20 KB), submit pending (5 KB),
    // approval/counter-offer view (8 KB), status/ETA check 2x (10 KB), counter-reply/cancel (15 * 5 KB)
    const patientOpsDay = Math.round((120 + 120 + 120 + 120 + 120 + 240 + 15) * bScale); // 855 at ref
    const patientKbDay = (120 * 3 + 120 * 20 + 120 * 5 + 120 * 8 + 240 * 10 + 15 * 5) * bScale; // 6,795 KB at ref

    // Solo Dentist + optional Receptionist (2 screens):
    // login (2*3), bootstrap (2*80), approval/counter-offer review (120*6*bScale),
    // schedule view (30*40), search (25*15*tScale), queue+consult+EWMA finish (50*5*tScale), live queue (30*15)
    const clinicOpsDay = Math.round(2 + 2 + (120 * bScale) + 30 + (25 * tScale) + (50 * tScale) + 30); // 259 at ref
    const clinicKbDay = (2 * 3 + 2 * 80) + (120 * 6 * bScale) + (30 * 40) + (25 * 15 * tScale) + (50 * 5 * tScale) + (30 * 15); // 3,161 KB at ref

    const baseOpsDay = patientOpsDay + clinicOpsDay; // 1,114 at default
    const baseMbDay = (patientKbDay + clinicKbDay) / 1024; // 9.72 MB/day at default

    // Traffic multiplier: Cache OFF explodes to 5.0x uncached click storm
    const mult = !cfg.cacheShield ? 5.0 : (cfg.trafficMode === 'heavy' ? 3.0 : 1.5);
    const opsDay = Math.round(baseOpsDay * mult);
    const opsMo = opsDay * daysMo;
    const jsonEgressMoMb = baseMbDay * mult * daysMo;

    // File storage & file egress (1 GB hard storage vault)
    const fileKbPerVisit = cfg.filesMode === 'xrays' ? 2048 : cfg.filesMode === 'compressed' ? 100 : 0;
    const storageMoMb = (cfg.maxPatientsPerDay * daysMo * fileKbPerVisit) / 1024;
    const storageYrGb = (cfg.maxPatientsPerDay * daysYr * fileKbPerVisit) / (1024 * 1024);
    const fileEgressMoMb = storageMoMb * 2.2; // viewed on upload + dentist chair + follow-up

    const totalEgressMoGb = (jsonEgressMoMb + fileEgressMoMb) / 1024;
    const egressPct = (totalEgressMoGb / hw.egressGb) * 100;

    // 3. Peak Live WebSockets & Realtime Broadcast Messages
    const activePatientSockets = cfg.socketPolicy === 'today_only'
      ? Math.min(cfg.onlinePatients, cfg.maxPatientsPerDay)
      : cfg.onlinePatients;
    const peakConns = staffScreens + activePatientSockets;
    const connsPct = (peakConns / hw.rtConns) * 100;

    const recipientsPerEvent = cfg.realtimeScope === 'scoped'
      ? (staffScreens + 1) // Solo Dentist + Optional Desk + 1 Affected Patient = 3
      : Math.max(staffScreens + 1, staffScreens + cfg.onlinePatients);
    const eventsPerDay = cfg.bookingsPerDay + (cfg.maxPatientsPerDay * 3); // booking/approval + arrival/chair/EWMA finish
    const rtMsgsDay = Math.round(eventsPerDay * recipientsPerEvent * mult);
    const rtMsgsMo = rtMsgsDay * daysMo;
    const rtMsgsPct = (rtMsgsMo / hw.rtMsgsMo) * 100;

    // 4. PostgreSQL Disk Growth (500 MB Fixed Hardware) & Keep-Last-3 Retention
    const bookingRowKb = 1.5;
    const visitRowKb = 2.0;
    const profileRowKb = 1.0;
    const overhead = 1.5;
    // Realistic solo clinic returning patient ratio (~38% brand-new profiles, 62% returning)
    const rawDailyDbKb = (cfg.bookingsPerDay * bookingRowKb + cfg.maxPatientsPerDay * visitRowKb + (cfg.bookingsPerDay * 0.45) * profileRowKb) * overhead;
    const rawYr1Mb = (rawDailyDbKb * daysYr) / 1024;
    const auditFactor = cfg.trafficMode === 'heavy' ? 1.35 : 1.0;

    const dbYr1HotMb = rawYr1Mb * auditFactor * (cfg.retention === 'keep_all' ? 1.0 : 0.42);
    const dbYr3HotMb = rawYr1Mb * auditFactor * (cfg.retention === 'keep_all' ? 3.0 : (0.42 + 2 * 0.28));
    const dbYr1Pct = (dbYr1HotMb / hw.dbDiskMb) * 100;
    const dbYr3Pct = (dbYr3HotMb / hw.dbDiskMb) * 100;
    const dbRiskPct = Math.max(dbYr1Pct, dbYr3Pct);

    // Keep-Last-3 Benchmark at patientBase x 20 historical visits
    const histRowsBefore = cfg.patientBase * 20;
    const histRowsAfter = cfg.retention === 'keep_all' ? histRowsBefore : cfg.patientBase * 3;
    const savedMbBenchmark = ((histRowsBefore - histRowsAfter) * (bookingRowKb + visitRowKb) * overhead) / 1024;

    // 5. Object Storage Vault (1 GB Fixed Hardware: Optional Files + Compressed Cold Archive)
    const archiveYr1Gb = cfg.retention === 'keep3_archive' ? ((rawYr1Mb * 0.58 * 0.25) / 1024) : 0; // gzip JSON archive ~4x smaller
    const totalStorageYr1Gb = storageYrGb + archiveYr1Gb;
    const storagePct = (totalStorageYr1Gb / hw.storageGb) * 100;
    const daysUntilStorageFull = fileKbPerVisit > 0
      ? Math.max(1, Math.round((hw.storageGb * 1024 * 1024) / Math.max(1, cfg.maxPatientsPerDay * fileKbPerVisit)))
      : 9999;

    // 6. Compute Invocations (500k/mo) & 500 MB RAM / 2 vCPU Working-Set Pressure
    const computeCallsMo = Math.round((cfg.bookingsPerDay * 2 + cfg.maxPatientsPerDay * 2) * daysMo + (cfg.zeroCostOps ? 60 : 0));
    const computePct = (computeCallsMo / hw.computeCallsMo) * 100;

    const ramBaseMb = 110; // PostgreSQL engine + extensions (btree_gist, pg_cron)
    const ramWorkingSetMb = (dbYr1HotMb * 0.45) + (cfg.cacheShield ? 28 : 165) + (cfg.retention === 'keep_all' ? 75 : 15) + (opsMo / 5000);
    const ramUsedMb = Math.min(hw.ramMb * 1.15, ramBaseMb + ramWorkingSetMb);
    const ramPct = (ramUsedMb / hw.ramMb) * 100;

    const mauMax = Math.min(cfg.bookingsPerDay * daysMo + staffScreens, cfg.patientBase + cfg.bookingsPerDay * 10);
    const mauPct = (mauMax / hw.mau) * 100;

    // 7. Live Load % for all 14 Illustrated 2.5D System Design Objects
    const nodeLoads = {
      patient_app: cfg.clinicFrozen ? 96 : clamp(Math.round((cfg.onlinePatients / 180) * 100), 14, 100),
      dentist_ws: clamp(Math.round(chairUtilPct), 15, 100),
      desk_screen: clamp(Math.round((cfg.maxPatientsPerDay / 50) * 85), 14, 100),

      cache_chip: cfg.cacheShield ? clamp(Math.round(16 + mult * 9), 15, 58) : 100,
      shield_gate: clamp(Math.round(14 + mauPct * 1.4 + (opsMo / 300000) * 28), 14, 92),

      api_server: clamp(Math.round(Math.max(ramPct * 0.72, (cfg.bookingsPerDay / 380) * 88)), 16, 100),
      approval_gate: cfg.clinicFrozen ? 96 : clamp(Math.round(18 + (cfg.bookingsPerDay / 340) * 75), 16, 100),
      emergency_switch: cfg.clinicFrozen ? 100 : 12,
      ewma_learner: clamp(Math.round(18 + (cfg.maxPatientsPerDay / 65) * 60), 15, 88),
      queue_pipe: cfg.clinicFrozen ? 88 : clamp(Math.round(chairUtilPct * 0.92), 14, 100),

      pg_db: clamp(Math.round(Math.max(dbRiskPct, ramPct * 0.85)), 15, 100),
      storage_vault: clamp(Math.round(Math.max(storagePct, cfg.filesMode === 'none' ? 9 : 24)), 9, 100),

      rt_tower: clamp(Math.round(Math.max(connsPct, rtMsgsPct)), 12, 100),
      cron_worker: cfg.zeroCostOps ? clamp(Math.round(14 + computePct * 1.2), 14, 85) : 96
    };

    // 8. Pure Software & Engineering Optimization Advisor (ZERO Paid Upsells!)
    const recommendations = [];

    if (cfg.clinicFrozen) {
      recommendations.push({
        severity: 'bad',
        title: {
          en: `🚨 Emergency Freeze ACTIVE — New Bookings Blocked (${emergencyPausedCount} Visits Held in Priority Queue)`,
          ar: `🚨 وضع الطوارئ مفعّل — الحجوزات الجديدة مجمّدة (${emergencyPausedCount} مريض في قائمة الأولوية)`
        },
        detail: {
          en: 'No new appointment times are issued while the dentist is away. Click Resume below to atomically shift all paused patients into the earliest valid open slots respecting Daily Cap & EWMA durations.',
          ar: 'لا تُمنح أي مواعيد جديدة أثناء غياب الطبيب. اضغط "استئناف العمل" لترحيل كل المرضى تلقائياً حسب أولويتهم لأقرب أوقات متاحة دون كسر السقف اليومي.'
        },
        fixLabel: { en: '✅ Resume Work & Auto-Shift Queue', ar: '✅ استئناف العمل وترحيل المواعيد تلقائياً' },
        patch: { clinicFrozen: false }
      });
    }

    if (chairUtilPct > 95) {
      recommendations.push({
        severity: 'bad',
        title: {
          en: `Solo Chair Overbooked (${Math.round(chairUtilPct)}% — ${requiredMins}m needed vs ${usableMins}m usable)`,
          ar: `ضغط كرسي الطبيب (${Math.round(chairUtilPct)}% — تحتاج ${requiredMins} د مقابل ${usableMins} د متاحة)`
        },
        detail: {
          en: `At EWMA avg ${cfg.learnedDurationMin}m/visit inside a ${cfg.workHours}h day (45m break), 1 solo dentist physically fits at most ${maxSafePatientsForDay} patients/day. Lower Daily Cap to ${maxSafePatientsForDay} or extend work hours.`,
          ar: `بمتوسط علاج ${cfg.learnedDurationMin} دقيقة داخل ${cfg.workHours} ساعات عمل (45 د راحة)، يستوعب الطبيب الواحد فيزيائياً ${maxSafePatientsForDay} مريضاً كحد أقصى. خفّض السقف اليومي أو زد ساعات العمل.`
        },
        fixLabel: { en: `Set Daily Cap -> ${maxSafePatientsForDay} pts/day`, ar: `ضبط السقف اليومي ← ${maxSafePatientsForDay} مريضاً` },
        patch: { maxPatientsPerDay: Math.max(10, Math.min(70, maxSafePatientsForDay)) }
      });
    }

    if (!cfg.cacheShield) {
      recommendations.push({
        severity: egressPct >= 80 || ramPct >= 85 ? 'bad' : 'warn',
        title: {
          en: `RAM Cache + 400ms Debounce OFF -> 5x Query Storm (${totalEgressMoGb.toFixed(2)} / 5 GB)`,
          ar: `كاش الذاكرة وـ 400ms معطّلان ← عاصفة 5x (${totalEgressMoGb.toFixed(2)} / 5 GB)`
        },
        detail: {
          en: 'Every tab switch and search keystroke hammers your 500 MB RAM database directly. Turn ON TanStack Query Cache + 400ms Debounce to cut reads & bandwidth by ~70% at $0.',
          ar: 'كل نقرة وحرف يضرب خادمك (500 MB RAM) مباشرة! فعّل كاش TanStack Query وتأخير البحث 400ms لخفض الطلبات والنقل بـ 70% مجاناً.'
        },
        fixLabel: { en: 'Enable Cache + 400ms Shield ($0)', ar: 'تفعيل درع الكاش + 400ms ($0)' },
        patch: { cacheShield: true }
      });
    }

    if (cfg.realtimeScope === 'global' && rtMsgsPct >= 65) {
      recommendations.push({
        severity: rtMsgsPct >= 95 ? 'bad' : 'warn',
        title: {
          en: `Global Broadcast Flooding 2M Msg Ceiling (${(rtMsgsMo / 1e6).toFixed(2)}M / 2M)`,
          ar: `البث العام يغرق حد 2M رسالة (${(rtMsgsMo / 1e6).toFixed(2)}M / 2M)`
        },
        detail: {
          en: `Broadcasting every queue change to all ${staffScreens + cfg.onlinePatients} browsers wastes ~95% of messages. Switch to Scoped Broadcast (Dentist + Desk + 1 affected patient = 3 recipients).`,
          ar: `إرسال كل تحديث لكل الـ ${staffScreens + cfg.onlinePatients} متصفح يهدر 95% من الرسائل! حوّل للبث الموجّه (الطبيب + الاستقبال + المريض المعني فقط).`
        },
        fixLabel: { en: 'Switch to Scoped Broadcast ($0)', ar: 'التحويل للبث الموجّه ($0)' },
        patch: { realtimeScope: 'scoped' }
      });
    }

    if (connsPct >= 80) {
      if (cfg.socketPolicy === 'all_browsers') {
        recommendations.push({
          severity: connsPct >= 100 ? 'bad' : 'warn',
          title: {
            en: `WebSocket Sockets Near 200 Limit (${peakConns} / 200)`,
            ar: `اتصالات WebSocket تقترب من حد 200 (${peakConns} / 200)`
          },
          detail: {
            en: 'Future-week patients browsing slots do NOT need live WebSockets! Restrict sockets strictly to TODAY’s waiting queue so peak connections drop by ~70% inside the 200 ceiling.',
            ar: 'مرضى الأسبوع القادم لا يحتاجون اتصال WebSocket حي! احصر الاتصالات بمرضى اليوم فقط لتنخفض الذروة بأكثر من 70% داخل حد 200.'
          },
          fixLabel: { en: 'Restrict to Today-Only Sockets ($0)', ar: 'حصر البث بمرضى اليوم فقط ($0)' },
          patch: { socketPolicy: 'today_only' }
        });
      } else {
        recommendations.push({
          severity: 'bad',
          title: {
            en: `Hard Physical Ceiling: ${peakConns} / 200 Concurrent Today Sockets`,
            ar: `سقف عتاد فيزيائي: ${peakConns} / 200 اتصال متزامن اليوم`
          },
          detail: {
            en: 'Even with Today-Only Sockets enabled, simultaneous live viewers exceed the fixed 200-socket hardware cap. Fall back to 60s cached polling for non-imminent patients.',
            ar: 'حتى بعد حصر البث بمرضى اليوم، عدد المتصلين يتجاوز سقف الـ 200 اتصال الثابت. استخدم Polling مخبأ كل 60 ثانية للمرضى غير القريبين.'
          },
          fixLabel: null,
          patch: null
        });
      }
    }

    if (storagePct >= 75 || (cfg.filesMode === 'xrays' && egressPct >= 80)) {
      recommendations.push({
        severity: (storagePct >= 100 || egressPct >= 100) ? 'bad' : 'warn',
        title: {
          en: `1 GB Storage Vault Saturated (${totalStorageYr1Gb.toFixed(1)} GB/yr · Fills in ~${daysUntilStorageFull}d!)`,
          ar: `امتلاء مخزن الملفات 1 GB (${totalStorageYr1Gb.toFixed(1)} GB/سنة · يمتلئ خلال ~${daysUntilStorageFull} يوماً!)`
        },
        detail: {
          en: 'Raw 2 MB dental X-rays exhaust a 1 GB storage disk & 5 GB monthly egress rapidly. Engineering Rule: store text clinical notes + tooth charts in DB and keep heavy X-rays offline on the clinic PC!',
          ar: 'صور الأشعة (2 MB) تملأ مساحة 1 GB وحد النقل 5 GB خلال أسابيع! القاعدة الهندسية: احفظ الملاحظات الطبية ومخطط الأسنان كنص فقط وأبقِ الأشعة الثقيلة محلياً في حاسوب العيادة.'
        },
        fixLabel: { en: 'Enforce Text-Only Records (0 KB)', ar: 'اعتماد السجلات النصية فقط (0 KB)' },
        patch: { filesMode: 'none' }
      });
    }

    if (dbRiskPct >= 75) {
      if (cfg.retention === 'keep_all') {
        recommendations.push({
          severity: dbRiskPct >= 95 ? 'bad' : 'warn',
          title: {
            en: `500 MB DB Disk Pressure: ${Math.round(dbYr1HotMb)} MB Yr1 -> ${Math.round(dbYr3HotMb)} MB Yr3`,
            ar: `ضغط قرص 500 MB: من ${Math.round(dbYr1HotMb)} MB سنة 1 ← ${Math.round(dbYr3HotMb)} MB سنة 3`
          },
          detail: {
            en: 'Keeping every historical visit in hot tables bloats indexes and fills the 500 MB disk. Enable Keep-Last-3 + Compressed Cold Archive to reclaim ~85% of old rows while preserving all 5 lifetime counters.',
            ar: 'إبقاء كل الزيارات القديمة يملأ قرص 500 MB ويبطئ الفهارس. فعّل سياسة آخر 3 زيارات + الأرشيف المضغوط لتوفير ~85% من الصفوف مع حفظ العدادات مدى الحياة.'
          },
          fixLabel: { en: 'Enable Keep-Last-3 + Archive ($0)', ar: 'تفعيل آخر 3 + أرشيف مضغوط ($0)' },
          patch: { retention: 'keep3_archive' }
        });
      } else {
        recommendations.push({
          severity: dbRiskPct >= 95 ? 'bad' : 'warn',
          title: {
            en: `Hard Physical Disk Limit Approaching (${Math.round(dbYr3HotMb)} / 500 MB by Year 3)`,
            ar: `الاقتراب من السقف الفيزيائي للقرص (${Math.round(dbYr3HotMb)} / 500 MB في السنة 3)`
          },
          detail: {
            en: 'At this high booking volume, Year-3 hot data nears the fixed 500 MB PostgreSQL disk cap. Trim verbose audit logs, run VACUUM FULL, and offload Cold Archive exports to external GitHub/local storage.',
            ar: 'بهذا الحجم العالي، تقترب بيانات السنة الثالثة من سقف 500 MB الثابت. شغّل VACUUM ونظّف سجلات التدقيق وصدّر الأرشيف للنسخ الخارجي.'
          },
          fixLabel: null,
          patch: null
        });
      }
    }

    if (egressPct >= 85 && cfg.cacheShield && cfg.filesMode !== 'xrays') {
      recommendations.push({
        severity: egressPct >= 100 ? 'bad' : 'warn',
        title: {
          en: `Hard Physical Bandwidth Ceiling (${totalEgressMoGb.toFixed(2)} / 5.0 GB/mo)`,
          ar: `الاقتراب من سقف النقل الفيزيائي (${totalEgressMoGb.toFixed(2)} / 5.0 GB/شهر)`
        },
        detail: {
          en: 'Dynamic JSON bandwidth is near the fixed 5 GB/month hardware allowance. Trim SELECT columns (fetch only needed fields), increase TanStack staleTime to 5m, and cache public treatment catalog at CDN edge.',
          ar: 'استهلاك JSON يقترب من سقف 5 GB الشهري الثابت. قلّص أعمدة SELECT وارفع زمن staleTime في الكاش إلى 5 دقائق وخزّن قائمة العلاجات في CDN.'
        },
        fixLabel: null,
        patch: null
      });
    }

    if (!cfg.zeroCostOps) {
      recommendations.push({
        severity: 'warn',
        title: {
          en: 'Operational Risk: 7-Day Idle Pause & Zero Automated Backups',
          ar: 'خطر تشغيلي: السبات بعد 7 أيام خمول وغياب النسخ الاحتياطي التلقائي'
        },
        detail: {
          en: 'Fixed $0 database instances pause after 7 idle days and have no built-in automated backups. Solve BOTH at $0 with a daily GitHub Actions health ping + nightly encrypted pg_dump workflow!',
          ar: 'الخادم المجاني يدخل السبات بعد 7 أيام خمول ولا يوفر نسخاً تلقائية. احلّ المشكلتين بـ $0 عبر مهمة GitHub Actions يومية للـ Ping ونسخ pg_dump مشفر ليلاً!'
        },
        fixLabel: { en: 'Enable $0 Ping + Nightly pg_dump', ar: 'تفعيل Ping يومي + نسخ pg_dump ($0)' },
        patch: { zeroCostOps: true }
      });
    }

    if (cfg.retention === 'keep3_delete') {
      recommendations.push({
        severity: 'warn',
        title: {
          en: 'Medical Compliance Note: Hard Delete Mode Active',
          ar: 'تنبيه قانوني طبي: وضع الحذف النهائي مفعّل'
        },
        detail: {
          en: 'Verify Algerian dental record retention periods before enabling hard delete — Keep-Last-3 + Encrypted Cold Archive achieves the same 85% DB disk savings with zero legal risk.',
          ar: 'تحقق من المدة القانونية لحفظ السجلات الطبية قبل الحذف النهائي — وضع "آخر 3 + الأرشيف البارد" يعطي نفس توفير الـ 85% بأمان كامل.'
        },
        fixLabel: { en: 'Switch to Safe Cold Archive', ar: 'التحويل للأرشيف البارد الآمن' },
        patch: { retention: 'keep3_archive' }
      });
    }

    const hasBad = recommendations.some((r) => r.severity === 'bad');
    const hasWarn = recommendations.some((r) => r.severity === 'warn');
    const overallStatus = hasBad ? 'bad' : hasWarn ? 'warn' : 'good';

    return {
      hw,
      overallStatus,
      mult,
      opsDay,
      opsMo,
      requiredMins,
      usableMins,
      chairUtilPct,
      maxSafePatientsForDay,
      emergencyPausedCount,
      totalEgressMoGb,
      egressPct,
      peakConns,
      connsPct,
      recipientsPerEvent,
      rtMsgsDay,
      rtMsgsMo,
      rtMsgsPct,
      dbYr1HotMb,
      dbYr3HotMb,
      dbYr1Pct,
      dbYr3Pct,
      dbRiskPct,
      totalStorageYr1Gb,
      storagePct,
      daysUntilStorageFull,
      computeCallsMo,
      computePct,
      ramUsedMb,
      ramPct,
      mauMax,
      mauPct,
      histRowsBefore,
      histRowsAfter,
      savedMbBenchmark,
      nodeLoads,
      recommendations,
      gauges: [
        {
          id: 'chair',
          label: { en: 'Solo Chair Cap & EWMA Time', ar: 'طاقة كرسي الطبيب (سقف + EWMA)' },
          value: `${cfg.maxPatientsPerDay}×${cfg.learnedDurationMin}m (${Math.round(chairUtilPct)}%)`,
          pct: chairUtilPct,
          level: levelFromPct(chairUtilPct)
        },
        {
          id: 'db',
          label: { en: 'PostgreSQL Disk (Yr 1 -> Yr 3)', ar: 'قرص PostgreSQL (سنة 1 ← 3)' },
          value: `${Math.round(dbYr1HotMb)}→${Math.round(dbYr3HotMb)} / ${hw.dbDiskMb} MB`,
          pct: dbRiskPct,
          level: levelFromPct(dbRiskPct)
        },
        {
          id: 'ram',
          label: { en: 'DB Compute (500 MB RAM · 2 vCPU)', ar: 'ذاكرة المعالجة (500 MB RAM)' },
          value: `~${Math.round(ramUsedMb)} / ${hw.ramMb} MB`,
          pct: ramPct,
          level: levelFromPct(ramPct)
        },
        {
          id: 'egress',
          label: { en: 'Monthly Bandwidth (Dynamic API)', ar: 'نقل البيانات الشهري (Bandwidth)' },
          value: `${totalEgressMoGb.toFixed(2)} / ${hw.egressGb.toFixed(0)} GB`,
          pct: egressPct,
          level: levelFromPct(egressPct)
        },
        {
          id: 'conns',
          label: { en: 'Live WebSocket Sockets', ar: 'اتصالات WebSocket الحية' },
          value: `${peakConns} / ${hw.rtConns}`,
          pct: connsPct,
          level: levelFromPct(connsPct)
        },
        {
          id: 'rtmsgs',
          label: { en: 'Realtime Broadcast Msgs / Mo', ar: 'رسائل البث اللحظي / شهر' },
          value: `${rtMsgsMo >= 1e6 ? (rtMsgsMo / 1e6).toFixed(2) + 'M' : Math.round(rtMsgsMo / 1e3) + 'k'} / 2M`,
          pct: rtMsgsPct,
          level: levelFromPct(rtMsgsPct)
        },
        {
          id: 'storage',
          label: { en: 'Object File Storage Vault', ar: 'مخزن الملفات والأرشيف' },
          value: `${totalStorageYr1Gb.toFixed(2)} / ${hw.storageGb.toFixed(0)} GB`,
          pct: storagePct,
          level: levelFromPct(storagePct)
        }
      ]
    };
  }

  return { FIXED_HARDWARE, DEFAULT_CONFIG, simulate, computeEwmaStep, levelFromPct };
})();
