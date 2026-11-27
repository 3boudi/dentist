/* ==========================================================================
   Dentist Clinic · Final System Architecture Workbench Engine
   7-Layer Full-System 2.5D SVG Renderer + Live Packets + Zones + EN/AR + Dark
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
    visitedSteps: new Set(['0:0'])
  };

  let activePackets = [];
  let lastFrame = 0;

  const $ = (id) => document.getElementById(id);
  const elModuleNav = $('moduleNav');
  const elStageHud = $('stageHud');
  const elStageLegend = $('stageLegend');
  const elStepperList = $('stepperList');
  const elLayerZones = $('layerZones');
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

    // Bottom 4-view selector
    $('stepperCounter').textContent = ui.stepOf(state.stepIdx + 1, lesson.steps.length);
    elStepperList.innerHTML = '';
    lesson.steps.forEach((st, i) => {
      const li = document.createElement('li');
      const isCurrent = i === state.stepIdx;
      const isDone = !isCurrent && state.visitedSteps.has(`${state.lessonIdx}:${i}`);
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

    // Right Rail Specification Card
    $('stepCounterLabel').textContent = ui.stepShort(state.stepIdx + 1, lesson.steps.length);
    const pill = $('stepKindPill');
    pill.textContent = ui.kinds[step.kind] || step.kind.toUpperCase();
    pill.className = `stage-pill stage-pill--${step.kind}`;

    $('stepTitle').textContent = t(step.title);
    $('stepBody').innerHTML = t(step.body).map((p) => `<p>${p}</p>`).join('');

    // Semantic Callout
    const callout = $('stepCallout');
    const cType = step.callout.type || 'insight';
    callout.className = `callout callout--${cType}`;
    const icons = { insight: '✦', tip: '⚡', warn: '▲', next: '→' };
    $('calloutIcon').textContent = icons[cType] || '✦';
    $('calloutLabel').textContent = ui.callouts[cType] || 'CORE ARCHITECTURE';
    $('calloutText').textContent = t(step.callout.text);

    // SYSTEM GUARANTEES List
    const chList = $('changesList');
    chList.innerHTML = '';
    (step.changes || []).forEach((c) => {
      const li = document.createElement('li');
      li.className = 'change-item';
      li.innerHTML = `<span class="change-badge">✓</span><span>${t(c)}</span>`;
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

    // GOALS SOLVED checklist (all verified goals of the final layer)
    const learnList = $('learnList');
    learnList.innerHTML = '';
    t(lesson.learnGoals).forEach((g) => {
      const li = document.createElement('li');
      li.className = 'learn-item';
      li.innerHTML = `<span class="learn-box">✓</span><span>${g}</span>`;
      learnList.appendChild(li);
    });
  }

  function renderHudAndLegend(step) {
    elStageHud.innerHTML = '';
    (step.hud || []).forEach((h) => {
      const chip = document.createElement('div');
      chip.className = 'hud-chip';
      chip.setAttribute('data-level', h.level || 'good');
      chip.innerHTML = `<span class="hud-chip__lbl">${h.label}</span><span class="hud-chip__val">${h.value}</span>`;
      elStageHud.appendChild(chip);
    });

    const ui = UI_TEXT[state.lang];
    const kinds = new Set((step.packets || []).map((p) => p.kind));
    elStageLegend.innerHTML = '';
    const colors = {
      req: { bg: '#f3b47f', sq: false },
      back: { bg: '#9fd28f', sq: false },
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

  /* ==================== 7-LAYER FULL-SYSTEM SVG RENDERER ==================== */
  function drawNode(n) {
    const g = svgEl('g', {
      transform: `translate(${n.x}, ${n.y})`,
      opacity: n.dim ? '0.54' : '1'
    });
    const gradUrl = `url(#g-${n.color || 'slab'}-top)`;
    const strokeCol = n.color === 'red' ? '#c0392b' : 'var(--edge)';

    const autoW = Math.max(150, (n.title ? n.title.length * 6.9 + 26 : 150), (n.sub ? n.sub.length * 6.0 + 22 : 150));
    const cardW = n.w ? Math.max(n.w, autoW) : autoW;
    const cardH = n.h || (n.type === 'laptop' || n.type === 'crowd' ? 66 : 64);
    const halfW = Math.round(cardW / 2);
    const halfH = Math.round(cardH / 2);

    if (n.type === 'db') {
      g.appendChild(svgEl('ellipse', { cx: 3, cy: 26, rx: 46, ry: 14, fill: 'var(--shadow-ink)', opacity: '0.26' }));
      g.appendChild(svgEl('path', {
        d: 'M-44 -16 V21 C-44 30 44 30 44 21 V-16 Z',
        fill: gradUrl, stroke: strokeCol, 'stroke-width': 1.7
      }));
      g.appendChild(svgEl('path', {
        d: 'M-44 3 C-44 12 44 12 44 3',
        fill: 'none', stroke: strokeCol, 'stroke-width': 1.2, opacity: '0.55'
      }));
      g.appendChild(svgEl('ellipse', {
        cx: 0, cy: -16, rx: 44, ry: 13.5,
        fill: gradUrl, stroke: strokeCol, 'stroke-width': 1.7
      }));
      g.appendChild(svgEl('ellipse', {
        cx: 0, cy: -16, rx: 32, ry: 7.5,
        fill: '#ffffff', opacity: '0.22'
      }));
    } else if (n.type === 'laptop') {
      g.appendChild(svgEl('rect', { x: -halfW + 3, y: -halfH + 3, width: cardW, height: cardH, rx: 11, fill: 'var(--shadow-ink)' }));
      g.appendChild(svgEl('rect', {
        x: -halfW, y: -halfH, width: cardW, height: cardH, rx: 11,
        fill: gradUrl, stroke: strokeCol, 'stroke-width': 1.65
      }));
      // Compact centered top-edge indicator bar (never collides with title/sub)
      g.appendChild(svgEl('rect', {
        x: -10, y: -halfH + 6, width: 20, height: 10, rx: 2.5,
        fill: 'var(--card-2)', stroke: strokeCol, 'stroke-width': 1.2
      }));
      g.appendChild(svgEl('line', {
        x1: -13, y1: -halfH + 19, x2: 13, y2: -halfH + 19,
        stroke: strokeCol, 'stroke-width': 1.6, 'stroke-linecap': 'round'
      }));
    } else if (n.type === 'crowd') {
      g.appendChild(svgEl('rect', { x: -halfW + 3, y: -halfH + 3, width: cardW, height: cardH, rx: 13, fill: 'var(--shadow-ink)' }));
      g.appendChild(svgEl('rect', {
        x: -halfW, y: -halfH, width: cardW, height: cardH, rx: 13,
        fill: gradUrl, stroke: strokeCol, 'stroke-width': 1.65
      }));
      [-22, 0, 22].forEach((ox, i) => {
        const fills = ['#f3b47f', '#9fd28f', '#a9c5e8'];
        g.appendChild(svgEl('circle', { cx: ox, cy: -halfH + 13, r: 4.5, fill: fills[i], stroke: 'var(--edge)', 'stroke-width': 1.2 }));
        g.appendChild(svgEl('path', {
          d: `M${ox - 6.5} ${-halfH + 24} C${ox - 6.5} ${-halfH + 18} ${ox + 6.5} ${-halfH + 18} ${ox + 6.5} ${-halfH + 24} Z`,
          fill: fills[i], stroke: 'var(--edge)', 'stroke-width': 1.2
        }));
      });
    } else {
      g.appendChild(svgEl('rect', { x: -halfW + 3, y: -halfH + 3, width: cardW, height: cardH, rx: 12, fill: 'var(--shadow-ink)' }));
      g.appendChild(svgEl('rect', {
        x: -halfW, y: -halfH, width: cardW, height: cardH, rx: 12,
        fill: gradUrl, stroke: strokeCol, 'stroke-width': 1.65
      }));
      g.appendChild(svgEl('line', {
        x1: -halfW + 10, y1: -halfH + 3.5, x2: halfW - 10, y2: -halfH + 3.5,
        stroke: '#ffffff', 'stroke-width': 1.4, opacity: '0.45', 'stroke-linecap': 'round'
      }));
    }

    // Floating Live Load Meter Pill
    if (typeof n.load === 'number') {
      const barCol = n.load >= 85 ? '#e5534b' : n.load >= 50 ? '#e8a33a' : '#4caf50';
      const mg = svgEl('g', { transform: `translate(-38, ${-halfH - 21})` });
      mg.appendChild(svgEl('rect', { x: 1.5, y: 2, width: 76, height: 16, rx: 8, fill: 'var(--shadow-ink)' }));
      mg.appendChild(svgEl('rect', { x: 0, y: 0, width: 76, height: 16, rx: 8, fill: 'var(--card-2)', stroke: 'var(--ink)', 'stroke-width': 1.2 }));
      mg.appendChild(svgEl('rect', { x: 6, y: 5, width: 35, height: 6, rx: 3, fill: 'var(--line)' }));
      mg.appendChild(svgEl('rect', { x: 6, y: 5, width: Math.max(4, (35 * n.load) / 100), height: 6, rx: 3, fill: barCol }));
      const ltxt = svgEl('text', { x: 70, y: 11.5, 'text-anchor': 'end', class: 'svg-pill-text', 'font-size': '8.2' });
      ltxt.textContent = `${n.load}%`;
      mg.appendChild(ltxt);
      g.appendChild(mg);
    }

    // Crisp non-overlapping text positions
    const titleY = n.type === 'db' ? 46 : (n.type === 'laptop' || n.type === 'crowd') ? 9 : -4;
    const subY = n.type === 'db' ? 59 : (n.type === 'laptop' || n.type === 'crowd') ? 22 : 12;

    const titleEl = svgEl('text', { x: 0, y: titleY, 'text-anchor': 'middle', class: 'svg-text-title' });
    titleEl.textContent = n.title;
    g.appendChild(titleEl);

    if (n.sub) {
      const subEl = svgEl('text', { x: 0, y: subY, 'text-anchor': 'middle', class: 'svg-text-sub' });
      subEl.textContent = n.sub;
      g.appendChild(subEl);
    }

    n._halfW = n.type === 'db' ? 48 : halfW;
    n._halfH = n.type === 'db' ? 32 : halfH;
    return g;
  }

  function renderStage(step) {
    elLayerZones.innerHTML = '';
    elLayerLinks.innerHTML = '';
    elLayerPackets.innerHTML = '';
    elLayerEnts.innerHTML = '';
    elLayerOver.innerHTML = '';
    elLayerHud.innerHTML = '';
    activePackets = [];

    // Layer 1: Architectural Zones
    (step.zones || []).forEach((z) => {
      elLayerZones.appendChild(svgEl('rect', { x: z.x, y: z.y, width: z.w, height: z.h, rx: 12, class: 'zone-box' }));
      const lbl = svgEl('text', { x: z.x + 10, y: z.y + 16, class: 'zone-lbl' });
      lbl.textContent = z.label;
      elLayerZones.appendChild(lbl);
    });

    // Layer 4: Entities (computed before links so exact box halfW/halfH are known)
    const nodeMap = {};
    (step.nodes || []).forEach((n) => {
      nodeMap[n.id] = n;
      elLayerEnts.appendChild(drawNode(n));
    });

    // Layer 2 & 5: Links + Payload Callouts
    (step.links || []).forEach((lk) => {
      const a = nodeMap[lk.from];
      const b = nodeMap[lk.to];
      if (!a || !b) return;

      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy) || 1;
      const padA = Math.min(a._halfW + 4, dist * 0.36);
      const padB = Math.min(b._halfW + 6, dist * 0.36);
      const x1 = a.x + (dx / dist) * padA;
      const y1 = a.y + (dy / dist) * padA;
      const x2 = b.x - (dx / dist) * padB;
      const y2 = b.y - (dy / dist) * padB;

      const markerMap = {
        solid: 'url(#arrow)',
        dashed: 'url(#arrow)',
        off: 'url(#arrow-muted)',
        beat: 'url(#arrow-green)',
        cut: 'url(#arrow-red)'
      };
      elLayerLinks.appendChild(svgEl('line', {
        x1, y1, x2, y2,
        class: `link--${lk.style || 'solid'}`,
        'marker-end': markerMap[lk.style || 'solid']
      }));

      if (lk.label) {
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2 - 20;
        const w = Math.max(76, lk.label.length * 6.0 + 18);
        const og = svgEl('g', { transform: `translate(${mx - w / 2}, ${my - 10})` });
        og.appendChild(svgEl('rect', { x: 1.5, y: 2, width: w, height: 20, rx: 6, fill: 'var(--shadow-ink)' }));
        og.appendChild(svgEl('rect', {
          x: 0, y: 0, width: w, height: 20, rx: 6,
          fill: lk.style === 'cut' ? 'var(--blush)' : 'var(--card-2)',
          stroke: lk.style === 'cut' ? '#c0392b' : 'var(--ink)',
          'stroke-width': 1.2
        }));
        const txt = svgEl('text', { x: w / 2, y: 13.5, 'text-anchor': 'middle', class: 'svg-pill-text' });
        txt.textContent = lk.label;
        og.appendChild(txt);
        elLayerOver.appendChild(og);
      }
    });

    // Layer 3: Animated Packets
    const pktColors = {
      req: '#f3b47f',
      back: '#9fd28f',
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
          ? svgEl('rect', { width: 9, height: 9, rx: 2, fill: pktColors[pk.kind] || '#f3b47f', stroke: 'var(--ink)', 'stroke-width': 1.35 })
          : svgEl('circle', { r: 4.5, fill: pktColors[pk.kind] || '#f3b47f', stroke: 'var(--ink)', 'stroke-width': 1.35 });
        elLayerPackets.appendChild(el);
        activePackets.push({
          el, isSq,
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

    // Layer 6: On-Canvas Summary Table Card
    if (step.card) {
      const c = step.card;
      const w = 310;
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
        const rk = svgEl('text', { x: 14, y: ry + 11, class: 'svg-text-sub', 'font-size': '9.2' });
        rk.textContent = r.k;
        const rv = svgEl('text', { x: w - 14, y: ry + 11, 'text-anchor': 'end', class: 'svg-pill-text', 'font-size': '9.2' });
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
      const clamped = Math.max(0.1, Math.min(0.9, prog));
      const x = p.x1 + (p.x2 - p.x1) * clamped;
      const y = p.y1 + (p.y2 - p.y1) * clamped;
      if (p.isSq) {
        p.el.setAttribute('x', (x - 4.5).toFixed(1));
        p.el.setAttribute('y', (y - 4.5).toFixed(1));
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
    requestAnimationFrame(tick);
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
  requestAnimationFrame(tick);
})();
