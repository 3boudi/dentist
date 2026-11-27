/* ==========================================================================
   Dentist Clinic Smart Management System — Real-Time Capacity Physics Engine
   Matches `simulations/capacity_simulation.py` accurately and dynamically
   computes every limit, node load %, bottleneck, and concrete fix prescription.
   ========================================================================== */

window.ClinicSimulator = (function () {
  const PLANS = {
    free: {
      id: 'free',
      priceLabel: { en: '$0 / mo (Supabase Free)', ar: '$0 / شهر (Supabase Free)' },
      dbMb: 500,
      egressGb: 5.0,
      rtMsgsMo: 2_000_000,
      rtConns: 200,
      storageGb: 1.0,
      mau: 50_000,
      autoBackups: false,
      idlePauseDays: 7,
      r2Offload: false
    },
    pro: {
      id: 'pro',
      priceLabel: { en: '$25 / mo (Supabase Pro)', ar: '$25 / شهر (Supabase Pro)' },
      dbMb: 8_192,
      egressGb: 250.0,
      rtMsgsMo: 5_000_000,
      rtConns: 500,
      storageGb: 100.0,
      mau: 100_000,
      autoBackups: true,
      idlePauseDays: 0,
      r2Offload: false
    },
    pro_r2: {
      id: 'pro_r2',
      priceLabel: { en: '$35–$45 / mo (Pro + R2 CDN)', ar: '$35–$45 / شهر (Pro + R2 CDN)' },
      dbMb: 16_384,
      egressGb: 500.0,
      rtMsgsMo: 10_000_000,
      rtConns: 1_000,
      storageGb: 1_000.0,
      mau: 250_000,
      autoBackups: true,
      idlePauseDays: 0,
      r2Offload: true
    }
  };

  const DEFAULT_CONFIG = {
    plan: 'free',              // 'free' | 'pro' | 'pro_r2'
    treatedPerDay: 50,         // 10..180
    bookingsPerDay: 200,       // 20..1000
    onlinePatients: 100,       // 5..450
    staffOnline: 5,            // 1..25
    workHours: 10,             // 4..16
    doctors: 1,                // 1..5
    patientBase: 10000,        // 1000..30000 (historical simulation size)
    trafficMode: 'heavy',      // 'normal' (1.5x) | 'heavy' (3.0x)
    cacheShield: true,         // true (TanStack Query + 400ms Debounce) | false (5x uncached)
    realtimeScope: 'scoped',   // 'scoped' (staff+1) | 'global' (all online)
    retention: 'keep3_archive',// 'keep3_archive' | 'keep3_delete' | 'keep_all'
    filesMode: 'none'          // 'none' | 'docs' (200KB) | 'xrays' (2MB)
  };

  function clamp(n, min, max) {
    return Math.max(min, Math.min(max, n));
  }

  function levelFromPct(pct) {
    if (pct >= 95) return 'bad';
    if (pct >= 70) return 'warn';
    return 'good';
  }

  function simulate(cfg) {
    const plan = PLANS[cfg.plan] || PLANS.free;
    const daysMo = 30;
    const daysYr = 365;

    // 1. Chair & Schedule Capacity (Clinical Time Physics)
    // Avg real dental appointment ~12 min baseline (mix of 10m follow-ups, 15m checkups, 30m root canals)
    const totalWorkMins = cfg.doctors * cfg.workHours * 60;
    const breakMins = cfg.doctors * 45; // 45 min breaks/sterilization per chair
    const usableMins = Math.max(60, totalWorkMins - breakMins);
    const avgMinutesAvailable = usableMins / Math.max(1, cfg.treatedPerDay);
    const requiredMins = cfg.treatedPerDay * 12; // 12 min realistic dental blend
    const chairUtilPct = (requiredMins / usableMins) * 100;

    // 2. Baseline Daily Logical Backend Actions & Dynamic JSON Egress (Turn 18 exact model)
    // Scaled proportionally to bookingsPerDay (ref 200), treatedPerDay (ref 50), staffOnline (ref 5)
    const bScale = cfg.bookingsPerDay / 200;
    const tScale = cfg.treatedPerDay / 50;
    const sScale = cfg.staffOnline / 5;

    // Patient dynamic JSON actions (excluding 0 KB static CDN page shell)
    const patientOpsDay = Math.round(1420 * bScale);
    const patientKbDay = (200 * 3 + 200 * 20 + 200 * 5 + 200 * 8 + 400 * 10 + 20 * 5) * bScale; // 11,300 KB at 200 bookings

    // Clinic staff actions
    const clinicOpsDay = Math.round((10 * sScale) + (150 * sScale) + (100 * tScale));
    const clinicKbDay = (5 * 3 + 5 * 100 + 50 * 50 + 50 * 20 + 50 * 20) * sScale + (50 * 5 + 50 * 5) * tScale; // 5,515 KB at ref

    const baseOpsDay = patientOpsDay + clinicOpsDay; // 1,680 at default
    const baseMbDay = (patientKbDay + clinicKbDay) / 1024; // 16.42 MB/day at default

    // Traffic multiplier: if cacheShield is OFF -> jumps to 5.0x human click storm!
    const mult = !cfg.cacheShield ? 5.0 : (cfg.trafficMode === 'heavy' ? 3.0 : 1.5);
    const opsDay = Math.round(baseOpsDay * mult);
    const opsMo = opsDay * daysMo;
    const opsYr = opsDay * daysYr;

    // Dynamic JSON egress (MB/month)
    const jsonEgressMoMb = baseMbDay * mult * daysMo;

    // File / X-Ray Storage & File Egress impact
    const fileKbPerVisit = cfg.filesMode === 'xrays' ? 2048 : cfg.filesMode === 'docs' ? 200 : 0;
    const storageMoMb = (cfg.treatedPerDay * daysMo * fileKbPerVisit) / 1024;
    const storageYrGb = (cfg.treatedPerDay * daysYr * fileKbPerVisit) / (1024 * 1024);
    // Each uploaded file viewed ~2.5 times (dentist + follow-up + patient); if R2 offload active -> 0 Supabase file egress
    const fileEgressMoMb = plan.r2Offload ? 0 : storageMoMb * 2.5;

    const totalEgressMoGb = (jsonEgressMoMb + fileEgressMoMb) / 1024;
    const egressPct = (totalEgressMoGb / plan.egressGb) * 100;

    // 3. Realtime Connections & Broadcast Messages
    const peakConns = cfg.staffOnline + cfg.onlinePatients;
    const connsPct = (peakConns / plan.rtConns) * 100;

    const recipientsPerEvent = cfg.realtimeScope === 'scoped'
      ? (cfg.staffOnline + 1)
      : Math.max(cfg.staffOnline + 1, peakConns);
    const baseRtDay = (cfg.bookingsPerDay + cfg.treatedPerDay) * recipientsPerEvent;
    const rtMsgsDay = Math.round(baseRtDay * mult);
    const rtMsgsMo = rtMsgsDay * daysMo;
    const rtMsgsPct = (rtMsgsMo / plan.rtMsgsMo) * 100;

    // 4. Database Growth (Year 1 & Year 3) + Keep-Last-3 Retention Physics
    // Returning patient realism: ~35% unique new profiles/day + 65% returning reuse,
    // plus worst-case reference calculation matching Turn 16/28.
    const bookingRowKb = 1.5;
    const visitRowKb = 2.0;
    const profileRowKb = 1.0;
    const overhead = 1.5;

    // Raw annual growth WITHOUT retention pruning (conservative model matching Python simulator)
    const rawDailyDbKb = (cfg.bookingsPerDay * bookingRowKb + cfg.treatedPerDay * visitRowKb + cfg.bookingsPerDay * profileRowKb) * overhead;
    const rawYr1Mb = (rawDailyDbKb * daysYr) / 1024;
    const auditFactor = cfg.trafficMode === 'heavy' ? 1.5 : 1.0;

    // Retention factor on active PostgreSQL hot tables:
    // Keep-Last-3 cuts historical completed appointment+consultation accumulation dramatically (~70-85% reduction over multi-year lifetime)
    const retentionHotFactor = cfg.retention === 'keep_all' ? 1.0 : 0.28;
    const dbYr1HotMb = rawYr1Mb * auditFactor * (cfg.retention === 'keep_all' ? 1.0 : 0.42);
    const dbYr3HotMb = rawYr1Mb * auditFactor * (cfg.retention === 'keep_all' ? 3.0 : (0.42 + 2 * retentionHotFactor));
    const dbYr1Pct = (dbYr1HotMb / plan.dbMb) * 100;
    const dbYr3Pct = (dbYr3HotMb / plan.dbMb) * 100;

    // Keep-Last-3 benchmark at user's chosen patientBase x 20 visits
    const histRowsBefore = cfg.patientBase * 20;
    const histRowsAfter = cfg.retention === 'keep_all' ? histRowsBefore : cfg.patientBase * 3;
    const histReductionPct = cfg.retention === 'keep_all' ? 0 : 85.0;
    const savedMbBenchmark = ((histRowsBefore - histRowsAfter) * (bookingRowKb + visitRowKb) * overhead) / 1024;

    // 5. Storage Quota % (Year 1 cumulative files + optional Cold Archive if inside Supabase Storage)
    const archiveYr1Gb = cfg.retention === 'keep3_archive' ? ((rawYr1Mb * 0.58) / 1024) : 0;
    const totalStorageYr1Gb = storageYrGb + archiveYr1Gb;
    const storagePct = (totalStorageYr1Gb / plan.storageGb) * 100;

    // 6. Monthly Active Users (upper bound)
    const mauMax = cfg.bookingsPerDay * daysMo + cfg.staffOnline;
    const mauPct = (mauMax / plan.mau) * 100;

    // 7. Compute Per-Node Live Loads (0..100%) so EVERY component on the master diagram reacts!
    const nodeLoads = {
      p_web: clamp(Math.round((cfg.onlinePatients / 180) * 100), 12, 100),
      r_desk: clamp(Math.round((cfg.treatedPerDay / 75) * 100), 15, 100),
      d_chair: clamp(Math.round(chairUtilPct), 15, 100),
      admin: clamp(Math.round(Math.max(dbYr1Pct, egressPct, connsPct) * 0.8), 10, 100),

      cache: cfg.cacheShield ? clamp(Math.round(18 + mult * 8), 15, 65) : 100,
      debounce: cfg.cacheShield ? clamp(Math.round(12 + bScale * 10), 12, 60) : 96,
      auth: clamp(Math.round(mauPct * 1.4 + 10), 10, 100),
      backoff: clamp(Math.round(connsPct * 0.65), 10, 100),

      e_sched: clamp(Math.round(16 + (cfg.bookingsPerDay / 600) * 75), 14, 100),
      e_queue: clamp(Math.round(chairUtilPct * 0.85), 14, 100),
      e_mem: clamp(Math.round(cfg.retention === 'keep_all' ? Math.min(100, 35 + dbYr3Pct * 0.6) : 18 + tScale * 10), 14, 100),

      tbl_sched: clamp(Math.round(12 + cfg.doctors * 10), 12, 70),
      tbl_patients: clamp(Math.round(15 + (cfg.patientBase / 30000) * 45), 14, 85),
      tbl_appts: clamp(Math.round(Math.max(dbYr1Pct * 0.9, (cfg.bookingsPerDay / 700) * 90)), 15, 100),
      tbl_consults: clamp(Math.round(cfg.retention === 'keep_all' ? Math.min(100, dbYr1Pct * 1.1) : Math.min(85, 18 + tScale * 14)), 14, 100),
      tbl_rls: clamp(Math.round(14 + (opsMo / 500000) * 40), 12, 85),

      rt_hub: clamp(Math.round(Math.max(connsPct, rtMsgsPct)), 12, 100),
      edge_jobs: clamp(Math.round(10 + (cfg.bookingsPerDay / 800) * 55), 10, 90),
      storage_arc: clamp(Math.round(Math.max(storagePct, cfg.filesMode === 'none' ? 8 : 25)), 8, 100),
      backups: plan.autoBackups ? 18 : 95
    };

    // 8. Actionable Engineering Recommendations ("WHAT BREAKS & EXACTLY WHAT TO CHANGE")
    const recommendations = [];

    if (chairUtilPct > 95) {
      const neededDoctors = Math.ceil((cfg.treatedPerDay * 12) / (cfg.workHours * 60 - 45));
      recommendations.push({
        severity: 'bad',
        title: {
          en: `Chair Time Overbooked (${Math.round(chairUtilPct)}% — only ${avgMinutesAvailable.toFixed(1)}m/patient)`,
          ar: `ضغط وقت الكرسي (${Math.round(chairUtilPct)}% — فقط ${avgMinutesAvailable.toFixed(1)} دقيقة/مريض)`
        },
        detail: {
          en: `${cfg.treatedPerDay} patients/day cannot fit inside ${cfg.doctors} chair × ${cfg.workHours}h. Add Dentist Chair #${Math.min(5, neededDoctors)} or extend clinic hours.`,
          ar: `${cfg.treatedPerDay} مريضاً يومياً لا تتسع في ${cfg.doctors} كرسي × ${cfg.workHours} ساعة. أضف طبيباً/كرسياً جديداً أو وسّع ساعات العمل.`
        },
        fixLabel: { en: `Add Chair (${Math.min(5, neededDoctors)} Doctors)`, ar: `أضف كرسي (${Math.min(5, neededDoctors)} أطباء)` },
        patch: { doctors: Math.min(5, Math.max(cfg.doctors + 1, neededDoctors)) }
      });
    }

    if (!cfg.cacheShield) {
      recommendations.push({
        severity: egressPct > 75 ? 'bad' : 'warn',
        title: {
          en: `Client Cache & Debounce OFF → 5x Traffic Storm (${totalEgressMoGb.toFixed(2)} GB/mo)`,
          ar: `الكاش والـ Debounce معطّلان ← عاصفة طلبات 5x (${totalEgressMoGb.toFixed(2)} GB/شهر)`
        },
        detail: {
          en: 'Every tab switch and typed letter hits PostgreSQL directly. Turn ON TanStack Query Cache + 400ms Debounce to cut backend reads by ~70%.',
          ar: 'كل نقرة وحرف يضرب قاعدة البيانات مباشرة! فعّل كاش TanStack Query وDebounce 400ms لخفض الضغط بنسبة 70%.'
        },
        fixLabel: { en: 'Enable Cache + 400ms Shield', ar: 'تفعيل درع الكاش + 400ms' },
        patch: { cacheShield: true }
      });
    }

    if (cfg.realtimeScope === 'global' && rtMsgsPct >= 70) {
      recommendations.push({
        severity: rtMsgsPct >= 95 ? 'bad' : 'warn',
        title: {
          en: `Global Broadcast Blowing Up Realtime (${(rtMsgsMo / 1_000_000).toFixed(2)}M / ${(plan.rtMsgsMo / 1_000_000).toFixed(0)}M msgs)`,
          ar: `البث العام يستهلك كل رسائل Realtime (${(rtMsgsMo / 1_000_000).toFixed(2)}M رسالة/شهر)`
        },
        detail: {
          en: `Sending every event to all ${peakConns} online users wastes ~94% of messages. Switch to Scoped Broadcast (staff + 1 patient).`,
          ar: `إرسال كل حدث لجميع الـ ${peakConns} متصل يهدر ~94% من الرسائل! حوّل إلى البث الموجّه (الموظفون + المريض المعني فقط).`
        },
        fixLabel: { en: 'Switch to Scoped Broadcast', ar: 'التحويل للبث الموجّه' },
        patch: { realtimeScope: 'scoped' }
      });
    }

    if (connsPct >= 85) {
      const targetPlan = peakConns > 500 ? 'pro_r2' : 'pro';
      recommendations.push({
        severity: connsPct >= 100 ? 'bad' : 'warn',
        title: {
          en: `Peak Connections Hit ${peakConns} / ${plan.rtConns} (${Math.round(connsPct)}%)`,
          ar: `ذروة الاتصالات وصلت ${peakConns} / ${plan.rtConns} (${Math.round(connsPct)}%)`
        },
        detail: {
          en: cfg.plan === 'free'
            ? 'Free tier caps at 200 concurrent WebSockets. Upgrade to Supabase Pro (500 conns) and auto-disconnect idle future-booking tabs.'
            : 'Upgrade Realtime pool or only open WebSockets for patients whose appointment is TODAY (never Days 2–30).',
          ar: cfg.plan === 'free'
            ? 'حد الخطة المجانية 200 اتصال متزامن. رقِّ إلى Supabase Pro (500 اتصال) وافصل التبويبات الخاملة تلقائياً.'
            : 'وسّع سعة Realtime ولا تفتح WebSocket إلا لمرضى اليوم فقط (ليس لمواعيد الأسبوع القادم).'
        },
        fixLabel: cfg.plan !== targetPlan ? { en: targetPlan === 'pro_r2' ? 'Upgrade to Pro + Scale' : 'Upgrade to Pro ($25/mo)', ar: targetPlan === 'pro_r2' ? 'ترقية إلى Pro + Scale' : 'الترقية إلى Pro ($25/شهر)' } : null,
        patch: cfg.plan !== targetPlan ? { plan: targetPlan } : null
      });
    }

    if (storagePct >= 75 || (cfg.filesMode === 'xrays' && !plan.r2Offload && egressPct >= 75)) {
      recommendations.push({
        severity: (storagePct >= 100 || egressPct >= 100) ? 'bad' : 'warn',
        title: {
          en: `Dental Files / X-Rays Exhausting Quota (Storage ${totalStorageYr1Gb.toFixed(1)} GB · Egress ${totalEgressMoGb.toFixed(1)} GB)`,
          ar: `صور الأشعة والملفات تتجاوز الحد (التخزين ${totalStorageYr1Gb.toFixed(1)} GB · النقل ${totalEgressMoGb.toFixed(1)} GB)`
        },
        detail: {
          en: 'Never store raw 2 MB X-rays directly on Free Storage/Egress. Offload images to Cloudflare R2 ($0 egress!) + WebP compression.',
          ar: 'لا تخزّن صور أشعة بحجم 2MB مباشرة في Supabase Free! انقل الصور إلى Cloudflare R2 (بلا رسوم Egress) مع ضغط WebP.'
        },
        fixLabel: { en: 'Enable Pro + Cloudflare R2', ar: 'تفعيل Pro + Cloudflare R2' },
        patch: { plan: 'pro_r2' }
      });
    }

    if (dbYr1Pct >= 75 || dbYr3Pct >= 95) {
      if (cfg.retention === 'keep_all') {
        recommendations.push({
          severity: dbYr1Pct >= 95 ? 'bad' : 'warn',
          title: {
            en: `Unbounded DB Growth: ${Math.round(dbYr1HotMb)} MB Yr1 → ${Math.round(dbYr3HotMb)} MB Yr3`,
            ar: `نمو قاعدة البيانات بلا حد: ${Math.round(dbYr1HotMb)} MB سنة 1 ← ${Math.round(dbYr3HotMb)} MB سنة 3`
          },
          detail: {
            en: 'Keeping every old visit in hot tables bloats indexes. Enable Keep-Last-3 + Encrypted Cold Archive to cut hot rows by 85% while staying legally compliant.',
            ar: 'إبقاء كل الزيارات القديمة في الجداول النشطة يبطئ القاعدة. فعّل سياسة آخر 3 زيارات + الأرشيف البارد لتوفير 85% من الصفوف.'
          },
          fixLabel: { en: 'Enable Keep-Last-3 + Archive', ar: 'تفعيل آخر 3 + الأرشيف البارد' },
          patch: { retention: 'keep3_archive' }
        });
      } else if (cfg.plan === 'free') {
        recommendations.push({
          severity: dbYr1Pct >= 100 ? 'bad' : 'warn',
          title: {
            en: `Approaching 500 MB Free DB Ceiling (${Math.round(dbYr3HotMb)} MB by Year 3)`,
            ar: `الاقتراب من حد 500 MB المجاني (${Math.round(dbYr3HotMb)} MB في السنة 3)`
          },
          detail: {
            en: 'Upgrade to Supabase Pro ($25/mo) for 8 GB PostgreSQL storage — 16x more space for years of clinic growth.',
            ar: 'الترقية إلى Supabase Pro ($25/شهر) تمنحك 8 GB مساحة PostgreSQL — 16 ضعف المساحة المجانية!'
          },
          fixLabel: { en: 'Upgrade to Pro ($25/mo)', ar: 'الترقية إلى Pro ($25/شهر)' },
          patch: { plan: 'pro' }
        });
      }
    }

    if (egressPct >= 80 && cfg.cacheShield && cfg.plan === 'free') {
      recommendations.push({
        severity: egressPct >= 100 ? 'bad' : 'warn',
        title: {
          en: `Monthly Egress Hit ${totalEgressMoGb.toFixed(2)} / ${plan.egressGb} GB`,
          ar: `نقل البيانات الشهري وصل ${totalEgressMoGb.toFixed(2)} / ${plan.egressGb} GB`
        },
        detail: {
          en: 'High booking traffic exceeds the 5 GB Free Egress allowance. Upgrade to Supabase Pro (250 GB/mo).',
          ar: 'حجم الحجوزات المرتفع يتجاوز حد 5GB المجاني. رقِّ إلى Supabase Pro (250 GB شهرياً).'
        },
        fixLabel: { en: 'Upgrade to Pro ($25/mo)', ar: 'الترقية إلى Pro ($25/شهر)' },
        patch: { plan: 'pro' }
      });
    }

    if (!plan.autoBackups) {
      recommendations.push({
        severity: 'warn',
        title: {
          en: 'Production Safety: Free Plan Pauses After 7 Idle Days & Has No Auto-Backups',
          ar: 'تنبيه الإنتاج: الخطة المجانية تتوقف بعد 7 أيام خمول ولا تملك نسخاً احتياطية تلقائية'
        },
        detail: {
          en: 'Great for development and 30-day testing! Before real patients rely on your dental clinic 24/7, switch to Supabase Pro ($25/mo) for zero pause + Daily Backups + PITR.',
          ar: 'ممتازة للتطوير والتجربة! لكن قبل اعتماد عيادتك عليها يومياً 24/7، انتقل إلى Supabase Pro ($25/شهر) للنسخ الاحتياطية اليومية وعدم التوقف.'
        },
        fixLabel: { en: 'Switch to Pro ($25/mo)', ar: 'الانتقال إلى Pro ($25/شهر)' },
        patch: { plan: 'pro' }
      });
    }

    if (cfg.retention === 'keep3_delete') {
      recommendations.push({
        severity: 'warn',
        title: {
          en: 'Medical Law Note: Hard Delete Mode Active',
          ar: 'تنبيه قانوني طبي: وضع الحذف النهائي مفعّل'
        },
        detail: {
          en: 'Verify Algerian dental record retention periods before enabling permanent auto-deletion in production — or use Keep-Last-3 + Cold Archive for the exact same 85% DB speedup with zero legal risk.',
          ar: 'تحقق من المدة القانونية لحفظ السجلات الطبية في الجزائر قبل تفعيل الحذف النهائي، أو استخدم الأرشيف البارد المشفر بنفس توفير الـ 85%!'
        },
        fixLabel: { en: 'Use Safe Cold Archive', ar: 'استخدام الأرشيف البارد الآمن' },
        patch: { retention: 'keep3_archive' }
      });
    }

    const hasBad = recommendations.some((r) => r.severity === 'bad');
    const hasWarn = recommendations.some((r) => r.severity === 'warn');
    const overallStatus = hasBad ? 'bad' : hasWarn ? 'warn' : 'good';

    return {
      plan,
      overallStatus,
      mult,
      opsDay,
      opsMo,
      opsYr,
      avgMinutesAvailable,
      chairUtilPct,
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
      totalStorageYr1Gb,
      storagePct,
      mauMax,
      mauPct,
      histRowsBefore,
      histRowsAfter,
      histReductionPct,
      savedMbBenchmark,
      nodeLoads,
      recommendations,
      gauges: [
        {
          id: 'chair',
          label: { en: 'Chair Schedule Load', ar: 'ضغط وقت كرسي الطبيب' },
          value: `${Math.round(chairUtilPct)}% (${avgMinutesAvailable.toFixed(1)}m/pt)`,
          pct: chairUtilPct,
          level: levelFromPct(chairUtilPct)
        },
        {
          id: 'db',
          label: { en: 'PostgreSQL DB (Yr 1 → Yr 3)', ar: 'حجم قاعدة البيانات (سنة 1 ← 3)' },
          value: `${Math.round(dbYr1HotMb)}→${Math.round(dbYr3HotMb)} / ${plan.dbMb >= 1024 ? (plan.dbMb / 1024).toFixed(0) + ' GB' : plan.dbMb + ' MB'}`,
          pct: Math.max(dbYr1Pct, dbYr3Pct * 0.75),
          level: levelFromPct(Math.max(dbYr1Pct, dbYr3Pct * 0.75))
        },
        {
          id: 'egress',
          label: { en: 'Monthly Egress (Bandwidth)', ar: 'نقل البيانات الشهري (Egress)' },
          value: `${totalEgressMoGb.toFixed(2)} / ${plan.egressGb} GB`,
          pct: egressPct,
          level: levelFromPct(egressPct)
        },
        {
          id: 'rtmsgs',
          label: { en: 'Realtime Messages / Month', ar: 'رسائل البث اللحظي / شهر' },
          value: `${rtMsgsMo >= 1_000_000 ? (rtMsgsMo / 1_000_000).toFixed(2) + 'M' : Math.round(rtMsgsMo / 1000) + 'k'} / ${(plan.rtMsgsMo / 1_000_000).toFixed(0)}M`,
          pct: rtMsgsPct,
          level: levelFromPct(rtMsgsPct)
        },
        {
          id: 'conns',
          label: { en: 'Peak Realtime Connections', ar: 'ذروة اتصالات Realtime المتزامنة' },
          value: `${peakConns} / ${plan.rtConns}`,
          pct: connsPct,
          level: levelFromPct(connsPct)
        },
        {
          id: 'storage',
          label: { en: 'Files / X-Rays / Archive (Yr 1)', ar: 'التخزين: أشعة وأرشيف (سنة 1)' },
          value: `${totalStorageYr1Gb.toFixed(2)} / ${plan.storageGb} GB`,
          pct: storagePct,
          level: levelFromPct(storagePct)
        }
      ]
    };
  }

  return { PLANS, DEFAULT_CONFIG, simulate, levelFromPct };
})();
