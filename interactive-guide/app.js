/* ==========================================================================
   Solo Dentist Clinic · Master Blueprint Controller
   Wires independent panel Hide/Show (Controls, Telemetry, Full Focus Mode),
   fixed-hardware sliders, Emergency Freeze switch, 6 clinical/hardware
   scenarios, 1-click $0 fixes, deep SQL inspector, EN/AR RTL & themes.
   ========================================================================== */

(function () {
  const Sim = window.ClinicSimulator;
  const BP = window.ClinicBlueprint;
  const $ = (id) => document.getElementById(id);

  const state = {
    lang: localStorage.getItem('dentist_lang') || 'en',
    theme: localStorage.getItem('dentist_theme') || 'light',
    hideLeft: localStorage.getItem('dentist_hide_left') === '1',
    hideRight: localStorage.getItem('dentist_hide_right') === '1',
    compactBanner: localStorage.getItem('dentist_compact_banner') === '1',
    scenarioId: 'normal',
    selectedNodeId: 'pg_db',
    cfg: { ...Sim.DEFAULT_CONFIG }
  };

  function tr(obj) {
    if (obj && typeof obj === 'object' && ('en' in obj || 'ar' in obj)) {
      return obj[state.lang] ?? obj.en;
    }
    return obj;
  }

  const canvas = window.MasterCanvas.create({
    svg: $('masterSvg'),
    viewport: $('svgViewport'),
    panZoomGroup: $('panZoomGroup'),
    layers: {
      zones: $('layerZones'),
      links: $('layerLinks'),
      packets: $('layerPackets'),
      nodes: $('layerNodes'),
      overlays: $('layerOverlays')
    },
    onSelectNode: (nodeId) => {
      state.selectedNodeId = nodeId;
      // If user clicks a node while right inspector is hidden, gently open right dock so they can inspect it
      if (state.hideRight) {
        state.hideRight = false;
      }
      renderAll();
    },
    onZoomChange: (pct) => {
      $('zoomLabel').textContent = `${pct}%`;
    }
  });

  const SLIDERS = [
    { key: 'maxPatientsPerDay', min: 10, max: 70, step: 1, fmtHtml: (v, l) => l === 'ar' ? `<span class="ltr-num">${v}</span> مريض/يوم` : `<span class="ltr-num">${v}</span> pts/d` },
    { key: 'bookingsPerDay', min: 10, max: 400, step: 10, fmtHtml: (v, l) => l === 'ar' ? `<span class="ltr-num">${v}</span> طلب/يوم` : `<span class="ltr-num">${v}</span> req/d` },
    { key: 'onlinePatients', min: 5, max: 250, step: 5, fmtHtml: (v, l) => l === 'ar' ? `<span class="ltr-num">${v}</span> متصفح` : `<span class="ltr-num">${v}</span> online` },
    { key: 'workHours', min: 4, max: 14, step: 1, fmtHtml: (v, l) => l === 'ar' ? `<span class="ltr-num">${v}</span> ساعة` : `<span class="ltr-num">${v}</span> h` },
    { key: 'learnedDurationMin', min: 8, max: 45, step: 1, fmtHtml: (v, l) => l === 'ar' ? `<span class="ltr-num">${v}</span> د` : `<span class="ltr-num">${v}</span> min` },
    { key: 'patientBase', min: 1000, max: 25000, step: 1000, fmtHtml: (v, l) => l === 'ar' ? `<span class="ltr-num">${(v / 1000).toFixed(0)}k</span> مريض` : `<span class="ltr-num">${(v / 1000).toFixed(0)}k</span> pts` }
  ];

  function isFocusMode() {
    return state.hideLeft && state.hideRight;
  }

  function applyStaticChrome() {
    document.documentElement.setAttribute('data-theme', state.theme);
    document.documentElement.setAttribute('lang', state.lang);
    document.documentElement.setAttribute('dir', state.lang === 'ar' ? 'rtl' : 'ltr');
    localStorage.setItem('dentist_theme', state.theme);
    localStorage.setItem('dentist_lang', state.lang);
    localStorage.setItem('dentist_hide_left', state.hideLeft ? '1' : '0');
    localStorage.setItem('dentist_hide_right', state.hideRight ? '1' : '0');
    localStorage.setItem('dentist_compact_banner', state.compactBanner ? '1' : '0');

    const ui = BP.UI[state.lang];
    const focused = isFocusMode();

    document.body.classList.toggle('hide-left', state.hideLeft);
    document.body.classList.toggle('hide-right', state.hideRight);
    $('scenarioBar').classList.toggle('is-compact', state.compactBanner);
    $('collapseBannerBtn').textContent = state.compactBanner ? '▸' : '▾';

    $('brandTitle').innerHTML = ui.brand;
    $('toggleControlsText').textContent = ui.toggleControls;
    $('toggleTelemetryText').textContent = ui.toggleTelemetry;
    $('focusModeText').textContent = focused ? ui.showAllPanels : ui.focusDiagram;
    $('toggleControlsBtn').classList.toggle('is-on', !state.hideLeft);
    $('toggleTelemetryBtn').classList.toggle('is-on', !state.hideRight);
    $('focusModeBtn').classList.toggle('is-active', focused);

    $('docsLink').textContent = ui.docsLink;
    $('resetText').textContent = ui.resetBtn;
    $('langToggle').textContent = ui.langBtn;
    $('themeIcon').textContent = state.theme === 'dark' ? '☀' : '☾';
    $('scenariosHead').textContent = ui.scenariosHead;
    $('controlsHead').textContent = ui.controlsHead;
    $('hwBudgetLbl').textContent = ui.hwBudgetLbl;
    $('clinicStateLbl').textContent = ui.clinicStateLbl;
    $('slidersHead').textContent = ui.slidersHead;
    $('togglesHead').textContent = ui.togglesHead;
    $('limitsHead').textContent = ui.limitsHead;
    $('advisorHead').textContent = ui.advisorHead;
    $('inspectorHead').textContent = ui.inspectorHead;
    $('fitText').textContent = ui.fit;
    $('expandText').textContent = focused ? ui.collapse : ui.expand;
    $('expandBtn').classList.toggle('is-active', focused);
    $('stageHint').textContent = ui.stageHint;
    $('replayText').textContent = ui.replay;
    $('pauseText').textContent = canvas.isPaused() ? ui.play : ui.pause;
  }

  function renderScenarios() {
    const mount = $('scenarioPills');
    mount.innerHTML = '';
    BP.SCENARIOS.forEach((sc) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'scenario-btn' + (sc.id === state.scenarioId ? ' is-active' : '');
      btn.setAttribute('data-sc', sc.id);
      btn.innerHTML = `<span>${sc.icon}</span><span>${tr(sc.label)}</span>`;
      btn.addEventListener('click', () => {
        state.scenarioId = sc.id;
        if (sc.configPatch) {
          state.cfg = { ...state.cfg, ...sc.configPatch };
        }
        renderAll();
      });
      mount.appendChild(btn);
    });
    const activeSc = BP.SCENARIOS.find((s) => s.id === state.scenarioId) || BP.SCENARIOS[0];
    $('scenarioBanner').textContent = tr(activeSc.banner);
  }

  function renderControls() {
    const ui = BP.UI[state.lang];

    const emgBtn = $('emergencyToggleBtn');
    emgBtn.classList.toggle('is-frozen', state.cfg.clinicFrozen);
    emgBtn.textContent = state.cfg.clinicFrozen ? ui.stateFrozen : ui.stateActive;

    const sMount = $('slidersMount');
    sMount.innerHTML = '';
    SLIDERS.forEach((s) => {
      const row = document.createElement('div');
      row.className = 'slider-row';
      const val = state.cfg[s.key];
      row.innerHTML = `
        <div class="slider-row__top">
          <span class="ctrl-lbl">${ui.labels[s.key]}</span>
          <span class="slider-val">${s.fmtHtml(val, state.lang)}</span>
        </div>
        <input type="range" min="${s.min}" max="${s.max}" step="${s.step}" value="${val}" />
      `;
      const input = row.querySelector('input');
      input.addEventListener('input', () => {
        state.cfg[s.key] = Number(input.value);
        renderAll();
      });
      sMount.appendChild(row);
    });

    const tMount = $('togglesMount');
    tMount.innerHTML = '';
    const selects = [
      { key: 'trafficMode', options: [{ v: 'normal', l: ui.opts.normal }, { v: 'heavy', l: ui.opts.heavy }] },
      { key: 'cacheShield', isBool: true, options: [{ v: 'true', l: ui.opts.on }, { v: 'false', l: ui.opts.off }] },
      { key: 'realtimeScope', options: [{ v: 'scoped', l: ui.opts.scoped }, { v: 'global', l: ui.opts.global }] },
      { key: 'socketPolicy', options: [{ v: 'today_only', l: ui.opts.today_only }, { v: 'all_browsers', l: ui.opts.all_browsers }] },
      { key: 'retention', options: [{ v: 'keep3_archive', l: ui.opts.keep3_archive }, { v: 'keep3_delete', l: ui.opts.keep3_delete }, { v: 'keep_all', l: ui.opts.keep_all }] },
      { key: 'filesMode', options: [{ v: 'none', l: ui.opts.none }, { v: 'compressed', l: ui.opts.compressed }, { v: 'xrays', l: ui.opts.xrays }] },
      { key: 'zeroCostOps', isBool: true, options: [{ v: 'true', l: ui.opts.ops_on }, { v: 'false', l: ui.opts.ops_off }] }
    ];

    selects.forEach((sel) => {
      const wrap = document.createElement('div');
      wrap.className = 'toggle-row';
      const curVal = String(state.cfg[sel.key]);
      wrap.innerHTML = `
        <span class="ctrl-lbl">${ui.labels[sel.key]}</span>
        <select class="toggle-select">
          ${sel.options.map((o) => `<option value="${o.v}" ${o.v === curVal ? 'selected' : ''}>${o.l}</option>`).join('')}
        </select>
      `;
      wrap.querySelector('select').addEventListener('change', (e) => {
        state.cfg[sel.key] = sel.isBool ? e.target.value === 'true' : e.target.value;
        renderAll();
      });
      tMount.appendChild(wrap);
    });
  }

  function renderHudAndLegend(sim) {
    const ui = BP.UI[state.lang];
    const chips = [
      { lbl: ui.hud.chair, val: `${Math.round(sim.chairUtilPct)}% (${state.cfg.maxPatientsPerDay}/d)`, level: Sim.levelFromPct(sim.chairUtilPct) },
      { lbl: ui.hud.disk, val: `${Math.round(sim.dbYr1HotMb)}→${Math.round(sim.dbYr3HotMb)}/500M`, level: Sim.levelFromPct(sim.dbRiskPct) },
      { lbl: ui.hud.bw, val: `${sim.totalEgressMoGb.toFixed(2)}/5G`, level: Sim.levelFromPct(sim.egressPct) },
      { lbl: ui.hud.socks, val: `${sim.peakConns}/200`, level: Sim.levelFromPct(sim.connsPct) },
      { lbl: ui.hud.rt, val: sim.rtMsgsMo >= 1e6 ? `${(sim.rtMsgsMo / 1e6).toFixed(1)}M/2M` : `${Math.round(sim.rtMsgsMo / 1e3)}k/2M`, level: Sim.levelFromPct(sim.rtMsgsPct) },
      { lbl: ui.hud.vault, val: `${sim.totalStorageYr1Gb.toFixed(2)}/1G`, level: Sim.levelFromPct(sim.storagePct) }
    ];
    $('stageHud').innerHTML = chips.map((c) => `
      <div class="hud-chip" data-level="${c.level}">
        <span class="hud-chip__lbl">${c.lbl}</span>
        <span class="hud-chip__val ltr-num">${c.val}</span>
      </div>
    `).join('');

    $('stageLegend').innerHTML = `
      <span class="legend-item"><span class="legend-dot" style="background:#f3b47f"></span><span>${ui.legend.req}</span></span>
      <span class="legend-item"><span class="legend-dot" style="background:#9fd28f"></span><span>${ui.legend.back}</span></span>
      <span class="legend-item"><span class="legend-dot legend-dot--sq" style="background:#8a73b8"></span><span>${ui.legend.write}</span></span>
      <span class="legend-item"><span class="legend-dot legend-dot--sq" style="background:#f0b24d"></span><span>${ui.legend.swap}</span></span>
      <span class="legend-item"><span class="legend-dot" style="background:#dc463e"></span><span>${ui.legend.kill}</span></span>
    `;
  }

  function renderRightDiagnostics(sim) {
    const ui = BP.UI[state.lang];

    $('hwBadge').textContent = tr(sim.hw.label);
    const vBanner = $('verdictBanner');
    vBanner.className = `verdict-banner verdict-banner--${sim.overallStatus}`;
    vBanner.textContent = sim.overallStatus === 'bad' ? `✕ ${ui.badLimits}` : sim.overallStatus === 'warn' ? `⚠ ${ui.warnLimits}` : `✓ ${ui.allHealthy}`;

    $('gaugesMount').innerHTML = sim.gauges.map((g) => `
      <div class="gauge">
        <div class="gauge__top">
          <span class="gauge__lbl">${tr(g.label)}</span>
          <span class="gauge__val ltr-num">${g.value}</span>
        </div>
        <div class="gauge__track">
          <div class="gauge__fill gauge__fill--${g.level}" style="width:${Math.min(100, Math.max(2, g.pct)).toFixed(1)}%"></div>
        </div>
      </div>
    `).join('');

    $('advisorCount').textContent = String(sim.recommendations.length);
    const aMount = $('advisorMount');
    aMount.innerHTML = '';

    if (sim.recommendations.length === 0) {
      const ok = document.createElement('div');
      ok.className = 'advisor-card advisor-card--ok';
      ok.innerHTML = `<p class="advisor-desc" style="margin:0">${ui.noFixesNeeded}</p>`;
      aMount.appendChild(ok);
    } else {
      sim.recommendations.forEach((rec) => {
        const card = document.createElement('div');
        card.className = `advisor-card advisor-card--${rec.severity}`;
        card.innerHTML = `
          <h3 class="advisor-title">${rec.severity === 'bad' ? '✕ ' : '⚠ '}${tr(rec.title)}</h3>
          <p class="advisor-desc">${tr(rec.detail)}</p>
        `;
        if (rec.fixLabel && rec.patch) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'fix-btn';
          btn.textContent = `⚡ ${tr(rec.fixLabel)}`;
          btn.addEventListener('click', () => {
            state.cfg = { ...state.cfg, ...rec.patch };
            if (state.scenarioId === 'stress' || (state.scenarioId === 'emergency' && rec.patch.clinicFrozen === false)) {
              state.scenarioId = 'normal';
            }
            renderAll();
          });
          card.appendChild(btn);
        }
        aMount.appendChild(card);
      });
    }

    const node = BP.NODES.find((n) => n.id === state.selectedNodeId) || BP.NODES[0];
    const load = sim.nodeLoads[node.id] ?? 20;
    const loadBadge = $('inspectorLoad');
    loadBadge.textContent = `${load}%`;
    loadBadge.style.background = load >= 95 ? 'var(--bad)' : load >= 70 ? 'var(--warn-bg)' : 'var(--green)';
    loadBadge.style.color = load >= 95 ? '#ffffff' : 'var(--ink)';

    $('inspectorMount').innerHTML = `
      <h3 class="insp-title">${node.title}</h3>
      <div class="insp-text" style="font-weight:700;margin-top:0">${tr(node.spec.role)}</div>
      <div class="insp-goal">🎯 ${tr(node.spec.goal)}</div>
      <div class="insp-tools">${node.spec.tools}</div>
      ${node.spec.sqlOrSchema ? `<pre class="insp-sql">${node.spec.sqlOrSchema}</pre>` : ''}
      <p class="insp-text">${tr(node.spec.details)}</p>
      <div class="insp-limit">📏 ${tr(node.spec.limitNote)}</div>
    `;
  }

  function renderAll() {
    const sim = Sim.simulate(state.cfg);
    const scenario = BP.SCENARIOS.find((s) => s.id === state.scenarioId) || BP.SCENARIOS[0];

    applyStaticChrome();
    renderScenarios();
    renderControls();
    renderHudAndLegend(sim);
    renderRightDiagnostics(sim);
    canvas.render({
      blueprint: BP,
      sim,
      cfg: state.cfg,
      scenario,
      selectedNodeId: state.selectedNodeId
    });
  }

  function toggleFocusMode() {
    if (isFocusMode()) {
      state.hideLeft = false;
      state.hideRight = false;
      state.compactBanner = false;
    } else {
      state.hideLeft = true;
      state.hideRight = true;
      state.compactBanner = true;
    }
    applyStaticChrome();
  }

  $('toggleControlsBtn').addEventListener('click', () => {
    state.hideLeft = !state.hideLeft;
    applyStaticChrome();
  });
  $('closeLeftBtn').addEventListener('click', () => {
    state.hideLeft = true;
    applyStaticChrome();
  });

  $('toggleTelemetryBtn').addEventListener('click', () => {
    state.hideRight = !state.hideRight;
    applyStaticChrome();
  });
  $('closeRightBtn').addEventListener('click', () => {
    state.hideRight = true;
    applyStaticChrome();
  });

  $('focusModeBtn').addEventListener('click', toggleFocusMode);
  $('expandBtn').addEventListener('click', toggleFocusMode);

  $('collapseBannerBtn').addEventListener('click', () => {
    state.compactBanner = !state.compactBanner;
    applyStaticChrome();
  });

  $('emergencyToggleBtn').addEventListener('click', () => {
    state.cfg.clinicFrozen = !state.cfg.clinicFrozen;
    state.scenarioId = state.cfg.clinicFrozen ? 'emergency' : 'normal';
    renderAll();
  });

  $('langToggle').addEventListener('click', () => {
    state.lang = state.lang === 'en' ? 'ar' : 'en';
    renderAll();
  });

  $('themeToggle').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    renderAll();
  });

  $('resetBtn').addEventListener('click', () => {
    state.cfg = { ...Sim.DEFAULT_CONFIG };
    state.scenarioId = 'normal';
    state.hideLeft = false;
    state.hideRight = false;
    state.compactBanner = false;
    canvas.resetView();
    renderAll();
  });

  $('zoomInBtn').addEventListener('click', () => canvas.zoomIn());
  $('zoomOutBtn').addEventListener('click', () => canvas.zoomOut());
  $('fitBtn').addEventListener('click', () => canvas.resetView());
  $('replayBtn').addEventListener('click', () => {
    canvas.replay();
    $('pauseBtn').classList.remove('is-paused');
    $('pauseText').textContent = BP.UI[state.lang].pause;
  });
  $('pauseBtn').addEventListener('click', () => {
    const isPaused = canvas.togglePause();
    $('pauseBtn').classList.toggle('is-paused', isPaused);
    $('pauseText').textContent = isPaused ? BP.UI[state.lang].play : BP.UI[state.lang].pause;
  });

  document.addEventListener('keydown', (e) => {
    if (document.activeElement && ['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
    if (e.key.toLowerCase() === 'r') canvas.replay();
    else if (e.key.toLowerCase() === 'f') toggleFocusMode();
    else if (e.key === '[') { state.hideLeft = !state.hideLeft; applyStaticChrome(); }
    else if (e.key === ']') { state.hideRight = !state.hideRight; applyStaticChrome(); }
    else if (e.code === 'Space') {
      e.preventDefault();
      const isPaused = canvas.togglePause();
      $('pauseBtn').classList.toggle('is-paused', isPaused);
      $('pauseText').textContent = isPaused ? BP.UI[state.lang].play : BP.UI[state.lang].pause;
    } else if (e.key === '+' || e.key === '=') canvas.zoomIn();
    else if (e.key === '-') canvas.zoomOut();
    else if (e.key === '0') canvas.resetView();
  });

  renderAll();
})();
