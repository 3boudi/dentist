/* ==========================================================================
   Dentist Clinic · Designed-to-Scale Interactive SVG & Step Workbench Engine
   6-Layer 2.5D SVG Renderer + Live Packet Animation + Bilingual EN/AR + Dark
   ========================================================================== */

(function () {
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const LESSONS = window.DENTIST_LESSONS;
  const UI_TEXT = window.DENTIST_UI_TEXT;

  const state = {
    lessonIdx: 0,
    stepIdx: 0,
    lang: localStorage.getItem('dentist_lang') || 'en',
    theme: localStorage.getItem('dentist_theme') || 'light',
    paused: false,
    visitedSteps: new Set(['0:0']),
    maxStepPerLesson: {}
  };

  let activePackets = [];
  let rafId = null;
  let lastFrame = 0;

  // DOM references
  const $ = (id) => document.getElementById(id);
  const elModuleNav = $('moduleNav');
  const elStageHud = $('stageHud');
  const elStageLegend = $('stageLegend');
  const elStepperList = $('stepperList');
  const elLayerLinks = $('layerLinks');
  const elLayerPackets = $('layerPackets');
  const elLayerEnts = $('layerEnts');
  const elLayerOver = $('layerOver');
  const elLayerHud = $('layerHud');

  function t(val) {
    if (val && typeof val === 'object' && ('en' in val || 'ar' in val)) {
      return val[state.lang] ?? val.en;
    }
    return val;
  }

  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    return el;
  }

  function applyThemeAndLang() {
    document.documentElement.setAttribute('data-theme', state.theme);
    document.documentElement.setAttribute('lang', state.lang);
    document.documentElement.setAttribute('dir', state.lang === 'ar' ? 'rtl' : 'ltr');
    localStorage.setItem('dentist_theme', state.theme);
    localStorage.setItem('dentist_lang', state.lang);

    const ui = UI_TEXT[state.lang];
    $('brandTitle').innerHTML = ui.brand;
    $('searchInput').placeholder = ui.searchPlaceholder;
    $('langToggle').textContent = ui.langBtn;
    $('themeIcon').textContent = state.theme === 'dark' ? '☀' : '☾';
    $('sidebarEyebrow').textContent = ui.sidebarEyebrow;
    $('progressLabel').textContent = ui.progressLabel;
    $('docsLink').textContent = ui.docsLink;
    $('replayText').textContent = ui.replay;
    $('pauseText').textContent = state.paused ? ui.play : ui.pause;
    $('stepperTitle').textContent = ui.inThisLesson;
    $('changesTitle').textContent = ui.whatChanged;
    $('learnTitle').textContent = ui.youllLearn;
    $('kbHint').innerHTML = ui.kbHint;
  }

  function renderSidebar() {
    elModuleNav.innerHTML = '';
    const totalStepsAll = LESSONS.reduce((acc, l) => acc + l.steps.length, 0);

    LESSONS.forEach((lesson, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mod-btn' + (idx === state.lessonIdx ? ' is-active' : '');

      const visitedInLesson = lesson.steps.filter((_, sIdx) => state.visitedSteps.has(`${idx}:${sIdx}`)).length;
      const done = visitedInLesson === lesson.steps.length;

      btn.innerHTML = `
        <span class="mod-folder" style="background:${lesson.folderColor}; color:#1d1b18;">${lesson.folderCode}</span>
        <span class="mod-btn__meta">
          <span class="mod-btn__title">${t(lesson.folderName)}</span>
          <span class="mod-btn__sub tabular">${visitedInLesson}/${lesson.steps.length}</span>
        </span>
        <span class="mod-check ${done ? 'is-done' : ''}">${done ? '✓' : ''}</span>
      `;
      btn.addEventListener('click', () => goTo(idx, 0));
      elModuleNav.appendChild(btn);
    });

    const visitedCount = state.visitedSteps.size;
    $('progressCount').textContent = `${visitedCount} / ${totalStepsAll}`;
    $('progressFill').style.width = `${Math.min(100, (visitedCount / totalStepsAll) * 100)}%`;
  }

  function renderHeaderAndRail(lesson, step) {
    const ui = UI_TEXT[state.lang];
    $('lessonBreadcrumb').textContent = ui.moduleOf(state.lessonIdx + 1, LESSONS.length, t(lesson.folderName));
    $('lessonTitle').textContent = t(lesson.title);
    $('lessonSubtitle').textContent = t(lesson.subtitle);

    const tagsWrap = $('lessonTags');
    tagsWrap.innerHTML = '';
    t(lesson.tags).forEach((tg) => {
      const sp = document.createElement('span');
      sp.className = `meta-pill meta-pill--${tg.tone}`;
      sp.textContent = tg.label;
      tagsWrap.appendChild(sp);
    });

    // Stepper
    $('stepperCounter').textContent = ui.stepOf(state.stepIdx + 1, lesson.steps.length);
    elStepperList.innerHTML = '';
    lesson.steps.forEach((st, i) => {
      const li = document.createElement('li');
      const isCurrent = i === state.stepIdx;
      const isDone = i < state.stepIdx || state.visitedSteps.has(`${state.lessonIdx}:${i}`);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'step-dot-btn' + (isCurrent ? ' is-current' : isDone ? ' is-done' : '');
      btn.innerHTML = `
        <span class="step-circle">${i + 1}</span>
        <span class="step-lbl">${t(st.shortLabel)}</span>
      `;
      btn.addEventListener('click', () => goTo(state.lessonIdx, i));
      li.appendChild(btn);
      elStepperList.appendChild(li);
    });

    // Right Rail Step Narrative
    $('stepCounterLabel').textContent = ui.stepShort(state.stepIdx + 1, lesson.steps.length);
    const pill = $('stepKindPill');
    pill.textContent = ui.kinds[step.kind] || step.kind.toUpperCase();
    pill.className = `stage-pill stage-pill--${step.kind}`;

    $('stepTitle').textContent = t(step.title);
    const bodyEl = $('stepBody');
    bodyEl.innerHTML = t(step.body).map((p) => `<p>${p}</p>`).join('');

    // Semantic Callout
    const callout = $('stepCallout');
    const cType = step.callout.type || 'insight';
    callout.className = `callout callout--${cType}`;
    const icons = { insight: '✦', tip: '☀', warn: '▲', next: '→' };
    $('calloutIcon').textContent = icons[cType] || '✦';
    $('calloutLabel').textContent = ui.callouts[cType] || 'KEY IDEA';
    $('calloutText').textContent = t(step.callout.text);

    // WHAT CHANGED Diff List
    const chList = $('changesList');
    chList.innerHTML = '';
    (step.changes || []).forEach((c) => {
      const li = document.createElement('li');
      li.className = 'change-item';
      const sym = c.op === 'add' ? '+' : '~';
      li.innerHTML = `<span class="change-badge change-badge--${c.op === 'add' ? 'add' : 'mod'}">${sym}</span><span>${t(c)}</span>`;
      chList.appendChild(li);
    });

    // Prev / Next buttons
    const prevBtn = $('prevBtn');
    const nextBtn = $('nextBtn');
    prevBtn.textContent = ui.back;
    prevBtn.disabled = state.lessonIdx === 0 && state.stepIdx === 0;

    if (state.stepIdx < lesson.steps.length - 1) {
      const nextStep = lesson.steps[state.stepIdx + 1];
      nextBtn.textContent = `${ui.nextPrefix}${t(nextStep.shortLabel)} ${state.lang === 'ar' ? '←' : '→'}`;
    } else if (state.lessonIdx < LESSONS.length - 1) {
      nextBtn.textContent = ui.nextLesson;
    } else {
      nextBtn.textContent = ui.finishGuide;
    }

    // YOU'LL LEARN checklist
    const learnList = $('learnList');
    learnList.innerHTML = '';
    const goals = t(lesson.learnGoals);
    const maxReached = Math.max(state.maxStepPerLesson[state.lessonIdx] || 0, state.stepIdx);
    state.maxStepPerLesson[state.lessonIdx] = maxReached;
    const thresholdStep = lesson.steps.length / goals.length;

    goals.forEach((g, idx) => {
      const checked = maxReached >= Math.floor((idx + 1) * thresholdStep) - 1 || maxReached === lesson.steps.length - 1;
      const li = document.createElement('li');
      li.className = 'learn-item' + (checked ? ' is-checked' : '');
      li.innerHTML = `<span class="learn-box">${checked ? '✓' : ''}</span><span>${g}</span>`;
      learnList.appendChild(li);
    });
  }

  function renderHudAndLegend(step) {
    // Top-Left Telemetry HUD
    elStageHud.innerHTML = '';
    (step.hud || []).forEach((h) => {
      const chip = document.createElement('div');
      chip.className = 'hud-chip';
      chip.setAttribute('data-level', h.level || 'good');
      chip.innerHTML = `<span class="hud-chip__lbl">${h.label}</span><span class="hud-chip__val">${h.value}</span>`;
      elStageHud.appendChild(chip);
    });

    // Bottom-Left Active Packet Legend
    const ui = UI_TEXT[state.lang];
    const kinds = new Set((step.packets || []).map((p) => p.kind));
    elStageLegend.innerHTML = '';
    const colors = {
      req: { bg: '#f3b47f', sq: false },
      back: { bg: '#9fd28f', sq: false },
      slow: { bg: '#efb041', sq: false },
      write: { bg: '#8a73b8', sq: true },
      kill: { bg: '#e5534b', sq: false }
    };
    kinds.forEach((k) => {
      if (!colors[k]) return;
      const item = document.createElement('span');
      item.className = 'legend-item';
      item.innerHTML = `<span class="legend-dot ${colors[k].sq ? 'legend-dot--sq' : ''}" style="background:${colors[k].bg}"></span><span>${ui.legend[k]}</span>`;
      elStageLegend.appendChild(item);
    });
    elStageLegend.hidden = kinds.size === 0;
  }

  /* ==================== 6-LAYER 2.5D SVG RENDERER ==================== */
  function drawNode(n) {
    const g = svgEl('g', {
      transform: `translate(${n.x}, ${n.y})`,
      opacity: n.dim ? '0.52' : '1'
    });
    const gradUrl = `url(#g-${n.color || 'slab'}-top)`;
    const strokeCol = n.color === 'red' ? '#c0392b' : 'var(--edge)';

    const cardW = Math.max(150, (n.title ? n.title.length * 7.2 + 28 : 150), (n.sub ? n.sub.length * 6.3 + 24 : 150));
    const halfW = Math.round(cardW / 2);

    if (n.type === 'db') {
      // 3D Isometric Cylinder Database
      g.appendChild(svgEl('ellipse', { cx: 3, cy: 27, rx: 46, ry: 15, fill: 'var(--shadow-ink)', opacity: '0.26' }));
      g.appendChild(svgEl('path', {
        d: 'M-44 -16 V22 C-44 31 44 31 44 22 V-16 Z',
        fill: gradUrl, stroke: strokeCol, 'stroke-width': 1.7
      }));
      g.appendChild(svgEl('path', {
        d: 'M-44 3 C-44 12 44 12 44 3',
        fill: 'none', stroke: strokeCol, 'stroke-width': 1.2, opacity: '0.55'
      }));
      g.appendChild(svgEl('ellipse', {
        cx: 0, cy: -16, rx: 44, ry: 14,
        fill: gradUrl, stroke: strokeCol, 'stroke-width': 1.7
      }));
      g.appendChild(svgEl('ellipse', {
        cx: 0, cy: -16, rx: 32, ry: 8,
        fill: '#ffffff', opacity: '0.22'
      }));
    } else if (n.type === 'laptop') {
      // Tactile 2.5D Device Slab with centered top laptop glyph (zero icon/text collision)
      g.appendChild(svgEl('rect', { x: -halfW + 3, y: -32, width: cardW, height: 68, rx: 12, fill: 'var(--shadow-ink)' }));
      g.appendChild(svgEl('rect', {
        x: -halfW, y: -35, width: cardW, height: 68, rx: 12,
        fill: gradUrl, stroke: strokeCol, 'stroke-width': 1.7
      }));
      g.appendChild(svgEl('rect', {
        x: -11, y: -27, width: 22, height: 13, rx: 3,
        fill: 'var(--card-2)', stroke: strokeCol, 'stroke-width': 1.3
      }));
      g.appendChild(svgEl('line', { x1: -15, y1: -11, x2: 15, y2: -11, stroke: strokeCol, 'stroke-width': 1.8, 'stroke-linecap': 'round' }));
    } else if (n.type === 'crowd') {
      // Rounded Stone Slab with 3 Capsule User Figures
      g.appendChild(svgEl('rect', { x: -halfW + 3, y: -31, width: cardW, height: 68, rx: 14, fill: 'var(--shadow-ink)' }));
      g.appendChild(svgEl('rect', {
        x: -halfW, y: -34, width: cardW, height: 68, rx: 14,
        fill: gradUrl, stroke: strokeCol, 'stroke-width': 1.7
      }));
      [-24, 0, 24].forEach((ox, i) => {
        const fills = ['#f3b47f', '#9fd28f', '#a9c5e8'];
        g.appendChild(svgEl('circle', { cx: ox, cy: -20, r: 5.2, fill: fills[i], stroke: 'var(--edge)', 'stroke-width': 1.3 }));
        g.appendChild(svgEl('path', {
          d: `M${ox - 7.5} -7 C${ox - 7.5} -14 ${ox + 7.5} -14 ${ox + 7.5} -7 Z`,
          fill: fills[i], stroke: 'var(--edge)', 'stroke-width': 1.3
        }));
      });
    } else {
      // 2.5D Extruded Prism Service Block
      g.appendChild(svgEl('rect', { x: -halfW + 3, y: -28, width: cardW, height: 64, rx: 13, fill: 'var(--shadow-ink)' }));
      g.appendChild(svgEl('rect', {
        x: -halfW, y: -32, width: cardW, height: 64, rx: 13,
        fill: gradUrl, stroke: strokeCol, 'stroke-width': 1.7
      }));
      g.appendChild(svgEl('line', {
        x1: -halfW + 10, y1: -29, x2: halfW - 10, y2: -29,
        stroke: '#ffffff', 'stroke-width': 1.5, opacity: '0.45', 'stroke-linecap': 'round'
      }));
    }

    // Floating Live Load Meter Pill above node
    if (typeof n.load === 'number') {
      const barCol = n.load >= 85 ? '#e5534b' : n.load >= 50 ? '#e8a33a' : '#4caf50';
      const mg = svgEl('g', { transform: 'translate(-40, -54)' });
      mg.appendChild(svgEl('rect', { x: 1.5, y: 2, width: 80, height: 17, rx: 8.5, fill: 'var(--shadow-ink)' }));
      mg.appendChild(svgEl('rect', { x: 0, y: 0, width: 80, height: 17, rx: 8.5, fill: 'var(--card-2)', stroke: 'var(--ink)', 'stroke-width': 1.2 }));
      mg.appendChild(svgEl('rect', { x: 6, y: 5.5, width: 38, height: 6, rx: 3, fill: 'var(--line)' }));
      mg.appendChild(svgEl('rect', { x: 6, y: 5.5, width: Math.max(4, (38 * n.load) / 100), height: 6, rx: 3, fill: barCol }));
      const ltxt = svgEl('text', { x: 74, y: 12, 'text-anchor': 'end', class: 'svg-pill-text', 'font-size': '8.5' });
      ltxt.textContent = `${n.load}%`;
      mg.appendChild(ltxt);
      g.appendChild(mg);
    }

    // Labels cleanly centered with zero icon overlap
    const titleEl = svgEl('text', {
      x: 0,
      y: n.type === 'db' ? 48 : n.type === 'laptop' ? 8 : n.type === 'crowd' ? 11 : -3,
      'text-anchor': 'middle',
      class: 'svg-text-title'
    });
    titleEl.textContent = n.title;
    g.appendChild(titleEl);

    if (n.sub) {
      const subEl = svgEl('text', {
        x: 0,
        y: n.type === 'db' ? 62 : n.type === 'laptop' ? 23 : n.type === 'crowd' ? 25 : 15,
        'text-anchor': 'middle',
        class: 'svg-text-sub'
      });
      subEl.textContent = n.sub;
      g.appendChild(subEl);
    }

    return g;
  }

  function renderStage(step) {
    elLayerLinks.innerHTML = '';
    elLayerPackets.innerHTML = '';
    elLayerEnts.innerHTML = '';
    elLayerOver.innerHTML = '';
    elLayerHud.innerHTML = '';
    activePackets = [];

    const nodeMap = {};
    (step.nodes || []).forEach((n) => {
      nodeMap[n.id] = n;
      elLayerEnts.appendChild(drawNode(n));
    });

    // Links + floating payload callouts
    (step.links || []).forEach((lk) => {
      const a = nodeMap[lk.from];
      const b = nodeMap[lk.to];
      if (!a || !b) return;

      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy) || 1;
      const padA = 68;
      const padB = 72;
      const x1 = a.x + (dx / dist) * Math.min(padA, dist * 0.35);
      const y1 = a.y + (dy / dist) * Math.min(padA, dist * 0.35);
      const x2 = b.x - (dx / dist) * Math.min(padB, dist * 0.35);
      const y2 = b.y - (dy / dist) * Math.min(padB, dist * 0.35);

      const markerMap = {
        solid: 'url(#arrow)',
        dashed: 'url(#arrow)',
        off: 'url(#arrow-muted)',
        beat: 'url(#arrow-green)',
        cut: 'url(#arrow-red)'
      };
      const path = svgEl('line', {
        x1, y1, x2, y2,
        class: `link--${lk.style || 'solid'}`,
        'marker-end': markerMap[lk.style || 'solid']
      });
      elLayerLinks.appendChild(path);

      if (lk.label) {
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2 - 20;
        const w = Math.max(82, lk.label.length * 6.3 + 18);
        const og = svgEl('g', { transform: `translate(${mx - w / 2}, ${my - 11})` });
        og.appendChild(svgEl('rect', { x: 1.5, y: 2, width: w, height: 21, rx: 6, fill: 'var(--shadow-ink)' }));
        og.appendChild(svgEl('rect', {
          x: 0, y: 0, width: w, height: 21, rx: 6,
          fill: lk.style === 'cut' ? 'var(--blush)' : 'var(--card-2)',
          stroke: lk.style === 'cut' ? '#c0392b' : 'var(--ink)',
          'stroke-width': 1.2
        }));
        const txt = svgEl('text', { x: w / 2, y: 14, 'text-anchor': 'middle', class: 'svg-pill-text' });
        txt.textContent = lk.label;
        og.appendChild(txt);
        elLayerOver.appendChild(og);
      }
    });

    // Animated Packets
    const pktColors = {
      req: '#f3b47f',
      back: '#9fd28f',
      slow: '#efb041',
      write: '#8a73b8',
      kill: '#e5534b'
    };
    (step.packets || []).forEach((pk) => {
      const a = nodeMap[pk.from];
      const b = nodeMap[pk.to];
      if (!a || !b) return;

      const count = pk.count || 2;
      for (let i = 0; i < count; i++) {
        const isSq = pk.kind === 'write';
        const el = isSq
          ? svgEl('rect', { width: 9.5, height: 9.5, rx: 2, fill: pktColors[pk.kind] || '#f3b47f', stroke: 'var(--ink)', 'stroke-width': 1.4 })
          : svgEl('circle', { r: 4.8, fill: pktColors[pk.kind] || '#f3b47f', stroke: 'var(--ink)', 'stroke-width': 1.4 });
        elLayerPackets.appendChild(el);
        activePackets.push({
          el,
          isSq,
          x1: a.x, y1: a.y,
          x2: b.x, y2: b.y,
          t: i / count,
          speed: pk.speed || 0.42,
          bounce: Boolean(pk.bounce)
        });
      }

      if (pk.bounce) {
        const bx = a.x + (b.x - a.x) * 0.72;
        const by = a.y + (b.y - a.y) * 0.72;
        const bg = svgEl('g', { transform: `translate(${bx}, ${by})` });
        bg.appendChild(svgEl('circle', { r: 9.5, fill: '#e5534b', stroke: 'var(--ink)', 'stroke-width': 1.4 }));
        const xt = svgEl('text', { x: 0, y: 4, 'text-anchor': 'middle', fill: '#ffffff', 'font-size': '12', 'font-weight': '800', 'font-family': 'var(--font-mono)' });
        xt.textContent = '×';
        bg.appendChild(xt);
        elLayerOver.appendChild(bg);
      }
    });

    // Optional On-Canvas Breakdown Card (.layer-hud)
    if (step.card) {
      const c = step.card;
      const w = 250;
      const h = 34 + c.rows.length * 22 + 8;
      const cg = svgEl('g', { transform: `translate(${c.x}, ${c.y})` });
      cg.appendChild(svgEl('rect', { x: 2.5, y: 3.5, width: w, height: h, rx: 10, fill: 'var(--shadow-ink)' }));
      cg.appendChild(svgEl('rect', { x: 0, y: 0, width: w, height: h, rx: 10, fill: 'var(--card)', stroke: 'var(--ink)', 'stroke-width': 1.5 }));
      const head = svgEl('text', { x: 12, y: 20, class: 'svg-pill-text', 'font-size': '9.5' });
      head.textContent = c.title;
      cg.appendChild(head);
      cg.appendChild(svgEl('line', { x1: 10, y1: 27, x2: w - 10, y2: 27, stroke: 'var(--line-strong)', 'stroke-width': 1.1 }));

      c.rows.forEach((r, i) => {
        const ry = 34 + i * 22;
        const toneBg = r.tone === 'bad' ? 'var(--blush)' : r.tone === 'warn' ? 'var(--sand)' : 'var(--green-soft)';
        cg.appendChild(svgEl('rect', { x: 8, y: ry - 2, width: w - 16, height: 19, rx: 5, fill: toneBg }));
        const rk = svgEl('text', { x: 14, y: ry + 11, class: 'svg-text-sub', 'font-size': '9.5' });
        rk.textContent = r.k;
        const rv = svgEl('text', { x: w - 14, y: ry + 11, 'text-anchor': 'end', class: 'svg-pill-text', 'font-size': '9.5' });
        rv.textContent = r.v;
        cg.appendChild(rk);
        cg.appendChild(rv);
      });
      elLayerHud.appendChild(cg);
    }

    updatePackets(0);
  }

  function updatePackets(dt) {
    activePackets.forEach((p) => {
      if (!state.paused) {
        p.t = (p.t + dt * p.speed) % 1;
      }
      const prog = p.bounce ? (p.t < 0.72 ? p.t : 0.72 - (p.t - 0.72) * 1.1) : p.t;
      const clamped = Math.max(0.08, Math.min(0.92, prog));
      const x = p.x1 + (p.x2 - p.x1) * clamped;
      const y = p.y1 + (p.y2 - p.y1) * clamped;
      if (p.isSq) {
        p.el.setAttribute('x', (x - 4.75).toFixed(1));
        p.el.setAttribute('y', (y - 4.75).toFixed(1));
      } else {
        p.el.setAttribute('cx', x.toFixed(1));
        p.el.setAttribute('cy', y.toFixed(1));
      }
    });
  }

  function tick(ts) {
    if (!lastFrame) lastFrame = ts;
    const dt = Math.min(0.05, (ts - lastFrame) / 1000);
    lastFrame = ts;
    updatePackets(dt);
    rafId = requestAnimationFrame(tick);
  }

  function renderAll() {
    const lesson = LESSONS[state.lessonIdx];
    const step = lesson.steps[state.stepIdx];
    state.visitedSteps.add(`${state.lessonIdx}:${state.stepIdx}`);

    applyThemeAndLang();
    renderSidebar();
    renderHeaderAndRail(lesson, step);
    renderHudAndLegend(step);
    renderStage(step);
  }

  function goTo(lessonIdx, stepIdx) {
    state.lessonIdx = Math.max(0, Math.min(LESSONS.length - 1, lessonIdx));
    const maxS = LESSONS[state.lessonIdx].steps.length - 1;
    state.stepIdx = Math.max(0, Math.min(maxS, stepIdx));
    renderAll();
  }

  function stepNext() {
    const lesson = LESSONS[state.lessonIdx];
    if (state.stepIdx < lesson.steps.length - 1) {
      goTo(state.lessonIdx, state.stepIdx + 1);
    } else if (state.lessonIdx < LESSONS.length - 1) {
      goTo(state.lessonIdx + 1, 0);
    } else {
      goTo(0, 0);
    }
  }

  function stepPrev() {
    if (state.stepIdx > 0) {
      goTo(state.lessonIdx, state.stepIdx - 1);
    } else if (state.lessonIdx > 0) {
      const prevL = state.lessonIdx - 1;
      goTo(prevL, LESSONS[prevL].steps.length - 1);
    }
  }

  function replayStep() {
    activePackets.forEach((p, i) => {
      p.t = (i * 0.25) % 1;
    });
    state.paused = false;
    $('pauseBtn').classList.remove('is-paused');
    $('pauseText').textContent = UI_TEXT[state.lang].pause;
    renderHudAndLegend(LESSONS[state.lessonIdx].steps[state.stepIdx]);
  }

  function togglePause() {
    state.paused = !state.paused;
    $('pauseBtn').classList.toggle('is-paused', state.paused);
    $('pauseText').textContent = state.paused ? UI_TEXT[state.lang].play : UI_TEXT[state.lang].pause;
  }

  // Search box handler
  function setupSearch() {
    const input = $('searchInput');
    const results = $('searchResults');

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        results.hidden = true;
        return;
      }
      const hits = [];
      LESSONS.forEach((l, li) => {
        l.steps.forEach((s, si) => {
          const hay = `${t(l.title)} ${t(s.title)} ${t(s.body).join(' ')}`.toLowerCase();
          if (hay.includes(q)) {
            hits.push({ li, si, lesson: t(l.folderName), title: t(s.title) });
          }
        });
      });

      results.innerHTML = '';
      if (hits.length === 0) {
        results.hidden = true;
        return;
      }
      hits.slice(0, 7).forEach((h) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'search-item';
        b.innerHTML = `<span>${h.title}</span><span class="search-item__meta">${h.lesson} · #${h.si + 1}</span>`;
        b.addEventListener('click', () => {
          goTo(h.li, h.si);
          input.value = '';
          results.hidden = true;
        });
        results.appendChild(b);
      });
      results.hidden = false;
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-box')) results.hidden = true;
    });
  }

  // Wire controls & keyboard shortcuts
  $('prevBtn').addEventListener('click', stepPrev);
  $('nextBtn').addEventListener('click', stepNext);
  $('replayBtn').addEventListener('click', replayStep);
  $('pauseBtn').addEventListener('click', togglePause);

  $('themeToggle').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    renderAll();
  });

  $('langToggle').addEventListener('click', () => {
    state.lang = state.lang === 'en' ? 'ar' : 'en';
    renderAll();
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      $('searchInput').focus();
      return;
    }
    if (document.activeElement && ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
    if (e.key === 'ArrowRight') {
      state.lang === 'ar' ? stepPrev() : stepNext();
    } else if (e.key === 'ArrowLeft') {
      state.lang === 'ar' ? stepNext() : stepPrev();
    } else if (e.key.toLowerCase() === 'r') {
      replayStep();
    } else if (e.code === 'Space') {
      e.preventDefault();
      togglePause();
    }
  });

  setupSearch();
  renderAll();
  rafId = requestAnimationFrame(tick);
})();
