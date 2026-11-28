/* ==========================================================================
   Solo Dentist Clinic · Authentic Illustrated 2.5D System Design SVG Engine
   Draws 14 distinct hand-crafted 2.5D hardware/software symbols (NO generic
   rectangular text cards!), smooth routed links, live hardware meters,
   interactive Emergency Switch state, animated multi-type packets, zoom & pan.
   ========================================================================== */

window.MasterCanvas = (function () {
  const SVG_NS = 'http://www.w3.org/2000/svg';

  function svgEl(tag, attrs = {}, text = null) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    if (text !== null) el.textContent = String(text);
    return el;
  }

  function create({ svg, viewport, panZoomGroup, layers, onSelectNode, onZoomChange }) {
    let activePackets = [];
    let paused = false;
    let lastFrame = 0;

    let scale = 1.0;
    let tx = 0;
    let ty = 0;
    let dragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragOrigX = 0;
    let dragOrigY = 0;

    function applyTransform() {
      panZoomGroup.setAttribute('transform', `translate(${tx.toFixed(1)}, ${ty.toFixed(1)}) scale(${scale.toFixed(3)})`);
      if (onZoomChange) onZoomChange(Math.round(scale * 100));
    }

    function setZoom(nextScale) {
      scale = Math.max(0.6, Math.min(1.9, nextScale));
      applyTransform();
    }

    function resetView() {
      scale = 1.0;
      tx = 0;
      ty = 0;
      applyTransform();
    }

    viewport.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.svg-node')) return;
      dragging = true;
      viewport.classList.add('is-dragging');
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragOrigX = tx;
      dragOrigY = ty;
      viewport.setPointerCapture(e.pointerId);
    });

    viewport.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const rect = svg.getBoundingClientRect();
      const ratioX = 1920 / Math.max(1, rect.width);
      const ratioY = 1040 / Math.max(1, rect.height);
      tx = dragOrigX + (e.clientX - dragStartX) * ratioX;
      ty = dragOrigY + (e.clientY - dragStartY) * ratioY;
      applyTransform();
    });

    viewport.addEventListener('pointerup', () => {
      dragging = false;
      viewport.classList.remove('is-dragging');
    });

    viewport.addEventListener('wheel', (e) => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.1 : -0.1;
      setZoom(scale + delta);
    }, { passive: false });

    /* ==================== 14 AUTHENTIC 2.5D ILLUSTRATED SYSTEM OBJECTS ==================== */
    function buildSymbol(sym, fillGrad, strokeCol, ctx) {
      const g = svgEl('g', { class: 'node-art' });
      const ink = 'var(--ink)';
      const card = 'var(--card-2)';
      const paper = 'var(--paper)';
      const sh = 'var(--shadow-ink)';

      switch (sym) {
        case 'phone_browser': {
          // Isometric ground pad
          g.appendChild(svgEl('polygon', { points: '-66,18 0,36 66,18 0,0', fill: paper, stroke: ink, 'stroke-width': 1.3, opacity: '0.88' }));
          // Browser window behind phone
          g.appendChild(svgEl('rect', { x: -57, y: -44, width: 82, height: 56, rx: 7, fill: sh }));
          g.appendChild(svgEl('rect', { x: -60, y: -48, width: 82, height: 56, rx: 7, class: 'node-body', fill: fillGrad, stroke: strokeCol, 'stroke-width': 1.8 }));
          g.appendChild(svgEl('rect', { x: -60, y: -48, width: 82, height: 13, rx: 6, fill: card, stroke: strokeCol, 'stroke-width': 1.3 }));
          [-51, -44, -37].forEach((cx, i) => {
            g.appendChild(svgEl('circle', { cx, cy: -41.5, r: 2.1, fill: ['#dc463e', '#e09524', '#3ea34b'][i] }));
          });
          // Slot grid inside browser
          for (let r = 0; r < 2; r++) {
            for (let c = 0; c < 3; c++) {
              const chosen = r === 0 && c === 1;
              g.appendChild(svgEl('rect', {
                x: -52 + c * 23, y: -29 + r * 14, width: 19, height: 9, rx: 3,
                fill: chosen ? (ctx.cfg.clinicFrozen ? '#dc463e' : '#3ea34b') : card,
                stroke: ink, 'stroke-width': 1
              }));
            }
          }
          // Smartphone foreground
          g.appendChild(svgEl('rect', { x: 17, y: -32, width: 38, height: 60, rx: 8, fill: sh }));
          g.appendChild(svgEl('rect', { x: 14, y: -35, width: 38, height: 60, rx: 8, class: 'node-body', fill: card, stroke: strokeCol, 'stroke-width': 1.8 }));
          g.appendChild(svgEl('rect', { x: 19, y: -26, width: 28, height: 38, rx: 3, fill: fillGrad, stroke: ink, 'stroke-width': 1.1 }));
          g.appendChild(svgEl('line', { x1: 28, y1: -30.5, x2: 38, y2: -30.5, stroke: ink, 'stroke-width': 1.7, 'stroke-linecap': 'round' }));
          g.appendChild(svgEl('circle', { cx: 33, cy: 19, r: 2.2, fill: ink }));
          if (ctx.cfg.clinicFrozen) {
            g.appendChild(svgEl('text', { x: 33, y: -3, 'text-anchor': 'middle', fill: '#dc463e', 'font-size': 12, 'font-weight': 800 }, '×'));
          } else {
            g.appendChild(svgEl('polyline', { points: '25,-7 31,-1 41,-12', fill: 'none', stroke: '#3ea34b', 'stroke-width': 2.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
          }
          break;
        }

        case 'workstation': {
          // Monitor stand
          g.appendChild(svgEl('ellipse', { cx: 0, cy: 25, rx: 32, ry: 7.5, fill: paper, stroke: ink, 'stroke-width': 1.4 }));
          g.appendChild(svgEl('rect', { x: -8, y: 12, width: 16, height: 13, fill: card, stroke: ink, 'stroke-width': 1.4 }));
          // Monitor bevel + shadow
          g.appendChild(svgEl('rect', { x: -57, y: -44, width: 120, height: 62, rx: 9, fill: sh }));
          g.appendChild(svgEl('rect', { x: -60, y: -48, width: 120, height: 62, rx: 9, class: 'node-body', fill: fillGrad, stroke: strokeCol, 'stroke-width': 1.9 }));
          g.appendChild(svgEl('rect', { x: -52, y: -40, width: 104, height: 46, rx: 4, fill: card, stroke: ink, 'stroke-width': 1.2 }));
          // Red allergy alert strip
          g.appendChild(svgEl('rect', { x: -48, y: -36, width: 96, height: 9, rx: 2, fill: '#f7bcb1', stroke: '#dc463e', 'stroke-width': 0.9 }));
          // Dental emblem
          g.appendChild(svgEl('circle', { cx: -30, cy: -11, r: 11, fill: fillGrad, stroke: ink, 'stroke-width': 1.2 }));
          g.appendChild(svgEl('path', { d: 'M-33 -11 H-27 M-30 -14 V-8', stroke: ink, 'stroke-width': 2.2, 'stroke-linecap': 'round' }));
          // Last-3 visit bars
          g.appendChild(svgEl('rect', { x: -12, y: -21, width: 54, height: 5, rx: 2, fill: '#3ea34b' }));
          g.appendChild(svgEl('rect', { x: -12, y: -13, width: 44, height: 5, rx: 2, fill: 'var(--line-strong)' }));
          g.appendChild(svgEl('rect', { x: -12, y: -5, width: 34, height: 5, rx: 2, fill: 'var(--line-strong)' }));
          break;
        }

        case 'tablet_desk': {
          g.appendChild(svgEl('rect', { x: -51, y: -38, width: 108, height: 60, rx: 9, fill: sh }));
          g.appendChild(svgEl('rect', { x: -54, y: -42, width: 108, height: 60, rx: 9, class: 'node-body', fill: fillGrad, stroke: strokeCol, 'stroke-width': 1.8 }));
          g.appendChild(svgEl('rect', { x: -46, y: -34, width: 92, height: 44, rx: 4, fill: card, stroke: ink, 'stroke-width': 1.2 }));
          for (let i = 0; i < 3; i++) {
            const ry = -24 + i * 12;
            g.appendChild(svgEl('circle', { cx: -36, cy: ry, r: 3.3, fill: i === 0 ? '#3ea34b' : '#e09524', stroke: ink, 'stroke-width': 0.9 }));
            g.appendChild(svgEl('rect', { x: -28, y: ry - 2.8, width: 42, height: 5.5, rx: 2, fill: 'var(--line-strong)' }));
            g.appendChild(svgEl('rect', { x: 20, y: ry - 3, width: 20, height: 6, rx: 3, fill: i === 0 ? '#cfe3b2' : '#fff5db', stroke: ink, 'stroke-width': 0.8 }));
          }
          break;
        }

        case 'cache_chip': {
          // Gold IC pins left & right
          for (let i = -2; i <= 2; i++) {
            const py = -14 + i * 11;
            g.appendChild(svgEl('line', { x1: -58, y1: py, x2: -44, y2: py, stroke: ink, 'stroke-width': 2.2, 'stroke-linecap': 'round' }));
            g.appendChild(svgEl('line', { x1: 44, y1: py, x2: 58, y2: py, stroke: ink, 'stroke-width': 2.2, 'stroke-linecap': 'round' }));
          }
          // 3D stacked RAM plates
          g.appendChild(svgEl('rect', { x: -45, y: -30, width: 90, height: 48, rx: 8, fill: card, stroke: ink, 'stroke-width': 1.3 }));
          g.appendChild(svgEl('rect', { x: -45, y: -38, width: 90, height: 48, rx: 8, fill: card, stroke: ink, 'stroke-width': 1.3 }));
          g.appendChild(svgEl('rect', { x: -45, y: -46, width: 90, height: 48, rx: 8, class: 'node-body', fill: fillGrad, stroke: strokeCol, 'stroke-width': 2 }));
          g.appendChild(svgEl('rect', { x: -32, y: -37, width: 64, height: 30, rx: 5, fill: card, stroke: ink, 'stroke-width': 1.2 }));
          // Lightning bolt
          g.appendChild(svgEl('polygon', { points: '-3,-33 -13,-19 -2,-19 -6,-9 11,-24 0,-24', fill: ctx.cfg.cacheShield ? '#e09524' : '#dc463e', stroke: ink, 'stroke-width': 1.3, 'stroke-linejoin': 'round' }));
          // 400ms tag
          g.appendChild(svgEl('rect', { x: 14, y: -12, width: 42, height: 15, rx: 5, fill: card, stroke: ink, 'stroke-width': 1.2 }));
          g.appendChild(svgEl('text', { x: 35, y: -2, 'text-anchor': 'middle', class: 'svg-mini' }, ctx.cfg.cacheShield ? '400ms' : 'OFF!'));
          break;
        }

        case 'shield_gate': {
          g.appendChild(svgEl('path', { d: 'M3 -44 L43 -29 V-1 C43 20 23 31 3 39 C-17 31 -37 20 -37 -1 V-29 Z', fill: sh }));
          g.appendChild(svgEl('path', { d: 'M0 -48 L40 -33 V-5 C40 16 20 27 0 35 C-20 27 -40 16 -40 -5 V-33 Z', class: 'node-body', fill: fillGrad, stroke: strokeCol, 'stroke-width': 2, 'stroke-linejoin': 'round' }));
          g.appendChild(svgEl('path', { d: 'M0 -39 L30 -27 V-6 C30 9 15 18 0 24 C-15 18 -30 9 -30 -6 V-27 Z', fill: card, stroke: ink, 'stroke-width': 1.2 }));
          g.appendChild(svgEl('path', { d: 'M-9 -13 V-20 A9 9 0 0 1 9 -20 V-13', fill: 'none', stroke: ink, 'stroke-width': 2.3 }));
          g.appendChild(svgEl('rect', { x: -15, y: -13, width: 30, height: 22, rx: 5, fill: fillGrad, stroke: ink, 'stroke-width': 1.5 }));
          g.appendChild(svgEl('circle', { cx: 0, cy: -4, r: 3.2, fill: ink }));
          g.appendChild(svgEl('line', { x1: 0, y1: -1, x2: 0, y2: 4.5, stroke: ink, 'stroke-width': 2, 'stroke-linecap': 'round' }));
          break;
        }

        case 'server_rack': {
          g.appendChild(svgEl('rect', { x: -41, y: -46, width: 88, height: 70, rx: 7, fill: sh }));
          g.appendChild(svgEl('rect', { x: -44, y: -50, width: 88, height: 70, rx: 7, class: 'node-body', fill: fillGrad, stroke: strokeCol, 'stroke-width': 1.9 }));
          [-43, -22, -1].forEach((by, i) => {
            g.appendChild(svgEl('rect', { x: -37, y: by, width: 74, height: 16, rx: 3, fill: card, stroke: ink, 'stroke-width': 1.2 }));
            g.appendChild(svgEl('line', { x1: -30, y1: by + 5.5, x2: -4, y2: by + 5.5, stroke: ink, 'stroke-width': 1.6, 'stroke-linecap': 'round', opacity: '0.6' }));
            g.appendChild(svgEl('line', { x1: -30, y1: by + 10.5, x2: -12, y2: by + 10.5, stroke: ink, 'stroke-width': 1.5, 'stroke-linecap': 'round', opacity: '0.45' }));
            g.appendChild(svgEl('circle', { cx: 20, cy: by + 8, r: 2.7, fill: ctx.cfg.clinicFrozen ? '#dc463e' : '#3ea34b', stroke: ink, 'stroke-width': 0.8 }));
            g.appendChild(svgEl('circle', { cx: 29, cy: by + 8, r: 2.7, fill: i === 1 ? '#e09524' : '#3ea34b', stroke: ink, 'stroke-width': 0.8 }));
          });
          // Cap pill
          g.appendChild(svgEl('rect', { x: -32, y: 12, width: 64, height: 15, rx: 5, fill: card, stroke: ink, 'stroke-width': 1.2 }));
          g.appendChild(svgEl('text', { x: 0, y: 22.5, 'text-anchor': 'middle', class: 'svg-mini' }, `Cap ${ctx.cfg.maxPatientsPerDay}/d`));
          break;
        }

        case 'approval_gate': {
          g.appendChild(svgEl('rect', { x: -53, y: -42, width: 112, height: 66, rx: 10, fill: sh }));
          g.appendChild(svgEl('rect', { x: -56, y: -46, width: 112, height: 66, rx: 10, class: 'node-body', fill: fillGrad, stroke: strokeCol, 'stroke-width': 1.9 }));
          g.appendChild(svgEl('line', { x1: -46, y1: -13, x2: -14, y2: -13, stroke: ink, 'stroke-width': 2 }));
          g.appendChild(svgEl('circle', { cx: -14, cy: -13, r: 5, fill: card, stroke: ink, 'stroke-width': 1.5 }));
          [
            { y: -33, bg: '#cfe3b2', col: '#1f6f31', txt: 'OK' },
            { y: -13, bg: '#fff5db', col: '#9a5d07', txt: 'SWAP' },
            { y: 7,   bg: '#fee3de', col: '#b02a22', txt: 'NO' }
          ].forEach((b) => {
            g.appendChild(svgEl('path', { d: `M-9 -13 C3 -13 6 ${b.y} 16 ${b.y}`, fill: 'none', stroke: ink, 'stroke-width': 1.6 }));
            g.appendChild(svgEl('rect', { x: 16, y: b.y - 8, width: 32, height: 16, rx: 5, fill: b.bg, stroke: ink, 'stroke-width': 1.2 }));
            g.appendChild(svgEl('text', { x: 32, y: b.y + 3.2, 'text-anchor': 'middle', fill: b.col, 'font-size': 8.5, 'font-weight': 800, 'font-family': 'var(--font-mono)' }, b.txt));
          });
          break;
        }

        case 'emergency_switch': {
          const frozen = ctx.cfg.clinicFrozen;
          g.appendChild(svgEl('rect', { x: -69, y: -38, width: 144, height: 60, rx: 12, fill: sh }));
          g.appendChild(svgEl('rect', { x: -72, y: -42, width: 144, height: 60, rx: 12, class: 'node-body', fill: frozen ? 'url(#g-red-top)' : 'url(#g-green-top)', stroke: frozen ? '#dc463e' : strokeCol, 'stroke-width': 2 }));
          // Tactile switch track
          g.appendChild(svgEl('rect', { x: -60, y: -28, width: 58, height: 32, rx: 16, fill: frozen ? '#dc463e' : '#3ea34b', stroke: ink, 'stroke-width': 1.5 }));
          g.appendChild(svgEl('circle', { cx: frozen ? -18 : -44, cy: -12, r: 12, fill: card, stroke: ink, 'stroke-width': 1.6 }));
          g.appendChild(svgEl('text', { x: frozen ? -43 : -20, y: -9, 'text-anchor': 'middle', fill: '#ffffff', 'font-size': 7.8, 'font-weight': 800, 'font-family': 'var(--font-mono)' }, frozen ? 'HOLD' : 'OPEN'));
          // Priority shift tickets on right side
          g.appendChild(svgEl('rect', { x: 4, y: -32, width: 58, height: 40, rx: 7, fill: card, stroke: ink, 'stroke-width': 1.2 }));
          [0, 1, 2].forEach((i) => {
            g.appendChild(svgEl('rect', { x: 10 + i * 16, y: -24, width: 13, height: 15, rx: 3, fill: frozen ? '#fee3de' : '#e4f4da', stroke: frozen ? '#dc463e' : ink, 'stroke-width': 1 }));
            g.appendChild(svgEl('text', { x: 16.5 + i * 16, y: -14, 'text-anchor': 'middle', class: 'svg-mini', 'font-size': 7 }, `${i + 1}`));
          });
          g.appendChild(svgEl('text', { x: 33, y: 2, 'text-anchor': 'middle', class: 'svg-mini', fill: frozen ? '#dc463e' : '#3ea34b' }, frozen ? `${ctx.sim.emergencyPausedCount} HELD` : 'SHIFT OK'));
          break;
        }

        case 'brain_learner': {
          g.appendChild(svgEl('rect', { x: -53, y: -42, width: 112, height: 64, rx: 9, fill: sh }));
          g.appendChild(svgEl('rect', { x: -56, y: -46, width: 112, height: 64, rx: 9, class: 'node-body', fill: fillGrad, stroke: strokeCol, 'stroke-width': 1.9 }));
          g.appendChild(svgEl('rect', { x: -48, y: -38, width: 96, height: 46, rx: 5, fill: card, stroke: ink, 'stroke-width': 1.2 }));
          g.appendChild(svgEl('line', { x1: -42, y1: -10, x2: 42, y2: -10, stroke: '#9c9487', 'stroke-width': 1.2, 'stroke-dasharray': '3,3' }));
          g.appendChild(svgEl('path', { d: 'M-42 -8 C-26 -29, -12 -11, 0 -22 C16 -31, 28 -23, 42 -25', fill: 'none', stroke: '#2f6ea8', 'stroke-width': 2.5, 'stroke-linecap': 'round' }));
          [[-42, -8, '#f3b47f'], [-14, -20, '#f3b47f'], [14, -26, '#f3b47f'], [38, -25, '#3ea34b']].forEach(([cx, cy, bg]) => {
            g.appendChild(svgEl('circle', { cx, cy, r: 3.1, fill: bg, stroke: ink, 'stroke-width': 1 }));
          });
          g.appendChild(svgEl('text', { x: 0, y: 4, 'text-anchor': 'middle', class: 'svg-mini' }, `EWMA ${ctx.cfg.learnedDurationMin}m`));
          break;
        }

        case 'queue_pipe': {
          g.appendChild(svgEl('rect', { x: -67, y: -26, width: 140, height: 40, rx: 20, fill: sh }));
          g.appendChild(svgEl('rect', { x: -70, y: -30, width: 140, height: 40, rx: 20, class: 'node-body', fill: fillGrad, stroke: strokeCol, 'stroke-width': 1.9 }));
          g.appendChild(svgEl('rect', { x: -60, y: -22, width: 120, height: 24, rx: 12, fill: card, stroke: ink, 'stroke-width': 1.2 }));
          [[-42, '#e2eefb', '#4'], [-14, '#fff5db', '#3'], [14, '#ffebd6', '#2'], [42, '#cfe3b2', '#1']].forEach(([cx, bg, lb]) => {
            g.appendChild(svgEl('circle', { cx, cy: -10, r: 9.8, fill: bg, stroke: ink, 'stroke-width': 1.3 }));
            g.appendChild(svgEl('text', { x: cx, y: -6.8, 'text-anchor': 'middle', class: 'svg-mini' }, lb));
          });
          g.appendChild(svgEl('rect', { x: -36, y: -48, width: 72, height: 15, rx: 6, fill: card, stroke: ink, 'stroke-width': 1.2 }));
          g.appendChild(svgEl('text', { x: 0, y: -37.5, 'text-anchor': 'middle', class: 'svg-mini' }, ctx.cfg.clinicFrozen ? 'PAUSED' : 'LIVE ETA'));
          break;
        }

        case 'db_cylinder': {
          const pct = Math.min(100, Math.max(4, ctx.sim.dbRiskPct));
          const barCol = pct >= 95 ? '#dc463e' : pct >= 70 ? '#e09524' : '#3ea34b';
          // Shadow base
          g.appendChild(svgEl('ellipse', { cx: 4, cy: 48, rx: 60, ry: 17, fill: sh, opacity: '0.82' }));
          // 3D cylinder barrel
          g.appendChild(svgEl('path', { d: 'M-58 -58 V42 A58 16 0 0 0 58 42 V-58 Z', class: 'node-body', fill: fillGrad, stroke: strokeCol, 'stroke-width': 2.1 }));
          // Disk platter bands
          [-26, 6, 28].forEach((ry) => {
            g.appendChild(svgEl('path', { d: `M-58 ${ry} A58 16 0 0 0 58 ${ry}`, fill: 'none', stroke: strokeCol, 'stroke-width': 1.3, opacity: '0.68' }));
          });
          // Cylinder cap
          g.appendChild(svgEl('ellipse', { cx: 0, cy: -58, rx: 58, ry: 16, fill: card, stroke: strokeCol, 'stroke-width': 2 }));
          g.appendChild(svgEl('ellipse', { cx: 0, cy: -58, rx: 45, ry: 11, fill: fillGrad, stroke: ink, 'stroke-width': 1.1, opacity: '0.75' }));
          // GiST Padlock plaque on front
          g.appendChild(svgEl('rect', { x: -42, y: -22, width: 84, height: 28, rx: 6, fill: card, stroke: ink, 'stroke-width': 1.5 }));
          g.appendChild(svgEl('circle', { cx: -27, cy: -8, r: 7.5, fill: '#fce0a6', stroke: ink, 'stroke-width': 1.2 }));
          g.appendChild(svgEl('text', { x: -27, y: -5.2, 'text-anchor': 'middle', class: 'svg-mini', 'font-size': 6.5 }, 'KEY'));
          g.appendChild(svgEl('text', { x: 10, y: -10, 'text-anchor': 'middle', class: 'svg-badge' }, 'GiST LOCK'));
          g.appendChild(svgEl('text', { x: 10, y: 1, 'text-anchor': 'middle', class: 'svg-mini' }, '6 Solo Tbls'));
          // Live 500 MB disk gauge inside cylinder base
          g.appendChild(svgEl('rect', { x: -48, y: 17, width: 96, height: 12, rx: 6, fill: card, stroke: ink, 'stroke-width': 1.2 }));
          g.appendChild(svgEl('rect', { x: -45, y: 19.5, width: Math.max(8, (90 * pct) / 100), height: 7, rx: 3.5, fill: barCol }));
          g.appendChild(svgEl('text', { x: 0, y: 41, 'text-anchor': 'middle', class: 'svg-mini' }, `${Math.round(ctx.sim.dbYr1HotMb)}→${Math.round(ctx.sim.dbYr3HotMb)}/500M`));
          break;
        }

        case 'storage_bucket': {
          g.appendChild(svgEl('polygon', { points: '3,-36 49,-16 49,24 3,44 -43,24 -43,-16', fill: sh }));
          g.appendChild(svgEl('polygon', { points: '-46,-20 0,0 0,40 -46,20', class: 'node-body', fill: fillGrad, stroke: strokeCol, 'stroke-width': 1.8 }));
          g.appendChild(svgEl('polygon', { points: '46,-20 0,0 0,40 46,20', fill: card, stroke: strokeCol, 'stroke-width': 1.8 }));
          g.appendChild(svgEl('polygon', { points: '0,-40 46,-20 0,0 -46,-20', fill: fillGrad, stroke: strokeCol, 'stroke-width': 1.8 }));
          g.appendChild(svgEl('rect', { x: -17, y: -32, width: 34, height: 16, rx: 3, fill: '#fff5db', stroke: ink, 'stroke-width': 1.2 }));
          g.appendChild(svgEl('text', { x: 22, y: 16, 'text-anchor': 'middle', class: 'svg-badge' }, `${ctx.sim.totalStorageYr1Gb.toFixed(1)}G`));
          break;
        }

        case 'broadcast_tower': {
          [30, 43, 56].forEach((r, i) => {
            const op = (0.85 - i * 0.22).toFixed(2);
            const cCol = ctx.sim.connsPct >= 95 || ctx.sim.rtMsgsPct >= 95 ? '#dc463e' : '#3ea34b';
            g.appendChild(svgEl('path', { d: `M${(-r * 0.72).toFixed(1)} ${(-32 - r * 0.14).toFixed(1)} A${r} ${r} 0 0 0 ${(-r * 0.72).toFixed(1)} ${(-12 + r * 0.14).toFixed(1)}`, fill: 'none', stroke: cCol, 'stroke-width': 2, opacity: op, 'stroke-linecap': 'round' }));
            g.appendChild(svgEl('path', { d: `M${(r * 0.72).toFixed(1)} ${(-32 - r * 0.14).toFixed(1)} A${r} ${r} 0 0 1 ${(r * 0.72).toFixed(1)} ${(-12 + r * 0.14).toFixed(1)}`, fill: 'none', stroke: cCol, 'stroke-width': 2, opacity: op, 'stroke-linecap': 'round' }));
          });
          g.appendChild(svgEl('polygon', { points: '0,-40 24,24 -24,24', class: 'node-body', fill: fillGrad, stroke: strokeCol, 'stroke-width': 2, 'stroke-linejoin': 'round' }));
          g.appendChild(svgEl('line', { x1: -11, y1: -6, x2: 11, y2: -6, stroke: ink, 'stroke-width': 1.4 }));
          g.appendChild(svgEl('line', { x1: -18, y1: 11, x2: 18, y2: 11, stroke: ink, 'stroke-width': 1.4 }));
          g.appendChild(svgEl('circle', { cx: 0, cy: -40, r: 7.5, fill: '#3ea34b', stroke: ink, 'stroke-width': 1.7 }));
          g.appendChild(svgEl('circle', { cx: 0, cy: -40, r: 2.8, fill: '#ffffff' }));
          g.appendChild(svgEl('rect', { x: -36, y: 12, width: 72, height: 15, rx: 5, fill: card, stroke: ink, 'stroke-width': 1.2 }));
          g.appendChild(svgEl('text', { x: 0, y: 22.5, 'text-anchor': 'middle', class: 'svg-mini' }, `${ctx.sim.peakConns}/200 WS`));
          break;
        }

        case 'cron_worker': {
          // Clock face
          g.appendChild(svgEl('circle', { cx: -15, cy: -10, r: 26, fill: sh }));
          g.appendChild(svgEl('circle', { cx: -18, cy: -13, r: 26, class: 'node-body', fill: fillGrad, stroke: strokeCol, 'stroke-width': 2 }));
          g.appendChild(svgEl('circle', { cx: -18, cy: -13, r: 19.5, fill: card, stroke: ink, 'stroke-width': 1.2 }));
          g.appendChild(svgEl('line', { x1: -18, y1: -13, x2: -18, y2: -26, stroke: ink, 'stroke-width': 2.2, 'stroke-linecap': 'round' }));
          g.appendChild(svgEl('line', { x1: -18, y1: -13, x2: -7, y2: -18, stroke: '#dc463e', 'stroke-width': 1.9, 'stroke-linecap': 'round' }));
          g.appendChild(svgEl('circle', { cx: -18, cy: -13, r: 2.3, fill: ink }));
          // Interlocking gear
          const gear = svgEl('g', { transform: 'translate(28, -2)' });
          gear.appendChild(svgEl('circle', { cx: 0, cy: 0, r: 18, fill: card, stroke: strokeCol, 'stroke-width': 3.2, 'stroke-dasharray': '5.5,3.5' }));
          gear.appendChild(svgEl('circle', { cx: 0, cy: 0, r: 12, fill: fillGrad, stroke: ink, 'stroke-width': 1.4 }));
          gear.appendChild(svgEl('circle', { cx: 0, cy: 0, r: 4.5, fill: card, stroke: ink, 'stroke-width': 1.3 }));
          g.appendChild(gear);
          // $0 Ping + Backup pill
          g.appendChild(svgEl('rect', { x: -46, y: 16, width: 92, height: 15, rx: 5, fill: ctx.cfg.zeroCostOps ? '#e8efd9' : '#fee3de', stroke: ink, 'stroke-width': 1.2 }));
          g.appendChild(svgEl('text', { x: 0, y: 26.5, 'text-anchor': 'middle', class: 'svg-mini' }, ctx.cfg.zeroCostOps ? 'PING + GPG OK' : 'NO BACKUP!'));
          break;
        }
      }

      return g;
    }

    function drawNode(n, loadPct, isSelected, isDimmed, ctx) {
      const g = svgEl('g', {
        class: `svg-node${isSelected ? ' is-selected' : ''}`,
        transform: `translate(${n.x}, ${n.y})`,
        opacity: isDimmed ? '0.24' : '1',
        'data-node': n.id
      });

      const hw = Math.round(n.w / 2);
      const hh = Math.round(n.h / 2);
      const isOverload = loadPct >= 95;
      const isWarn = loadPct >= 70 && loadPct < 95;
      const fillGrad = isOverload ? 'url(#g-red-top)' : `url(#g-${n.color}-top)`;
      const strokeCol = isOverload ? '#dc463e' : isWarn ? '#c98218' : 'var(--edge)';

      // Click hit target + selection / overload halos
      g.appendChild(svgEl('rect', {
        x: -hw, y: -hh, width: n.w, height: n.h, rx: 14,
        fill: 'transparent'
      }));
      g.appendChild(svgEl('rect', {
        x: -hw - 4, y: -hh - 4, width: n.w + 8, height: n.h + 8, rx: 15,
        class: 'node-select-ring'
      }));
      if (isOverload) {
        g.appendChild(svgEl('rect', {
          x: -hw - 2, y: -hh - 2, width: n.w + 4, height: n.h + 4, rx: 14,
          class: 'node-overload-ring'
        }));
      }

      // Top-left compact badge + top-right live % hardware meter pill
      const tagText = (n.id === 'emergency_switch' && ctx.cfg.clinicFrozen)
        ? 'FROZEN!'
        : (isOverload ? 'LIMIT!' : n.badge);
      const bw = Math.min(n.w - 76, Math.max(58, tagText.length * 5.2 + 12));
      g.appendChild(svgEl('rect', {
        x: -hw + 4, y: -hh + 2, width: bw, height: 17, rx: 5,
        fill: isOverload ? '#dc463e' : 'var(--card-2)',
        stroke: 'var(--ink)', 'stroke-width': 1.2
      }));
      g.appendChild(svgEl('text', {
        x: -hw + 4 + bw / 2, y: -hh + 13.5,
        'text-anchor': 'middle', class: 'svg-badge',
        fill: isOverload ? '#ffffff' : 'var(--ink)'
      }, tagText));

      const barCol = isOverload ? '#dc463e' : isWarn ? '#e09524' : '#3ea34b';
      const mg = svgEl('g', { transform: `translate(${hw - 68}, ${-hh + 2})` });
      mg.appendChild(svgEl('rect', { x: 0, y: 0, width: 64, height: 17, rx: 8.5, fill: 'var(--card-2)', stroke: 'var(--ink)', 'stroke-width': 1.2 }));
      mg.appendChild(svgEl('rect', { x: 5, y: 5.5, width: 26, height: 6, rx: 3, fill: 'var(--line)' }));
      mg.appendChild(svgEl('rect', { x: 5, y: 5.5, width: Math.max(3, (26 * Math.min(100, loadPct)) / 100), height: 6, rx: 3, fill: barCol }));
      mg.appendChild(svgEl('text', { x: 59, y: 11.5, 'text-anchor': 'end', class: 'svg-mini' }, `${loadPct}%`));
      g.appendChild(mg);

      // Illustrated 2.5D hardware/software symbol centered cleanly
      const artOffsetY = n.symbol === 'db_cylinder' ? -6 : -6;
      const artGroup = buildSymbol(n.symbol, fillGrad, strokeCol, ctx);
      artGroup.setAttribute('transform', `translate(0, ${artOffsetY})`);
      g.appendChild(artGroup);

      // Crisp high-contrast 2-line caption plate directly underneath the illustrated object
      const capY = hh - 32;
      g.appendChild(svgEl('rect', {
        x: -hw + 4, y: capY - 12, width: n.w - 8, height: 34, rx: 8,
        fill: 'var(--card-2)', stroke: strokeCol, 'stroke-width': 1.25, opacity: '0.96'
      }));
      g.appendChild(svgEl('text', { x: 0, y: capY + 2, 'text-anchor': 'middle', class: 'svg-title' }, n.title));
      g.appendChild(svgEl('text', { x: 0, y: capY + 16, 'text-anchor': 'middle', class: 'svg-sub' }, n.sub));

      g.addEventListener('click', (e) => {
        e.stopPropagation();
        if (onSelectNode) onSelectNode(n.id);
      });

      return g;
    }

    function render({ blueprint, sim, cfg, scenario, selectedNodeId }) {
      layers.zones.innerHTML = '';
      layers.links.innerHTML = '';
      layers.packets.innerHTML = '';
      layers.nodes.innerHTML = '';
      layers.overlays.innerHTML = '';
      activePackets = [];

      const hlSet = scenario.highlightNodes ? new Set(scenario.highlightNodes) : null;
      const ctx = { sim, cfg };

      // 1. Zones
      blueprint.ZONES.forEach((z) => {
        layers.zones.appendChild(svgEl('rect', { x: z.x, y: z.y, width: z.w, height: z.h, rx: 14, class: 'zone-box' }));
        layers.zones.appendChild(svgEl('text', { x: z.x + 12, y: z.y + 19, class: 'zone-lbl' }, z.label));
      });

      // 2. Illustrated Nodes
      const nodeMap = {};
      blueprint.NODES.forEach((n) => {
        nodeMap[n.id] = n;
        const load = sim.nodeLoads[n.id] ?? 20;
        const isDimmed = hlSet ? !hlSet.has(n.id) : false;
        layers.nodes.appendChild(drawNode(n, load, n.id === selectedNodeId, isDimmed, ctx));
      });

      // 3. Clean Port-to-Port Cubic Bézier & Top-Bus Highway Signal Links
      function resolvePort(node, portName) {
        const hw = node.w / 2;
        const hh = node.h / 2;
        switch (portName) {
          case 'right':    return { x: node.x + hw + 2, y: node.y - 8,  dir: 'r' };
          case 'rightTop': return { x: node.x + hw + 2, y: node.y - 34, dir: 'r' };
          case 'rightBot': return { x: node.x + hw + 2, y: node.y + 18, dir: 'r' };
          case 'left':     return { x: node.x - hw - 2, y: node.y - 8,  dir: 'l' };
          case 'leftTop':  return { x: node.x - hw - 2, y: node.y - 34, dir: 'l' };
          case 'leftBot':  return { x: node.x - hw - 2, y: node.y + 18, dir: 'l' };
          case 'top':      return { x: node.x,          y: node.y - hh - 3, dir: 'u' };
          case 'bottom':   return { x: node.x,          y: node.y + hh + 3, dir: 'd' };
          default:         return { x: node.x + hw + 2, y: node.y - 8,  dir: 'r' };
        }
      }

      function nudgeDir(p, d) {
        if (p.dir === 'r') return { x: p.x + d, y: p.y };
        if (p.dir === 'l') return { x: p.x - d, y: p.y };
        if (p.dir === 'd') return { x: p.x, y: p.y + d };
        return { x: p.x, y: p.y - d };
      }

      function routeLink(lk, a, b) {
        const p0 = resolvePort(a, lk.fromPort || 'right');
        const p3 = resolvePort(b, lk.toPort || 'left');

        // Dedicated Top Return Bus Highway (e.g. Broadcast Tower -> Solo Clinic Devices)
        if (lk.busY !== undefined) {
          const r = 18;
          const dir = p3.x < p0.x ? -1 : 1;
          const d = `M${p0.x.toFixed(1)} ${p0.y.toFixed(1)} V${(lk.busY + r).toFixed(1)} Q${p0.x.toFixed(1)} ${lk.busY} ${(p0.x + dir * r).toFixed(1)} ${lk.busY} H${(p3.x - dir * r).toFixed(1)} Q${p3.x.toFixed(1)} ${lk.busY} ${p3.x.toFixed(1)} ${(lk.busY + r).toFixed(1)} V${p3.y.toFixed(1)}`;
          return {
            d, p0, p3,
            labelPt: { x: (p0.x + p3.x) / 2, y: lk.busY },
            sample: (t) => {
              const seg1 = Math.abs(p0.y - lk.busY);
              const seg2 = Math.abs(p3.x - p0.x);
              const seg3 = Math.abs(p3.y - lk.busY);
              const tot = seg1 + seg2 + seg3 || 1;
              const dDist = t * tot;
              if (dDist <= seg1) return { x: p0.x, y: p0.y - dDist };
              if (dDist <= seg1 + seg2) return { x: p0.x + dir * (dDist - seg1), y: lk.busY };
              return { x: p3.x, y: lk.busY + (dDist - seg1 - seg2) };
            }
          };
        }

        // Smooth Horizontal or Vertical Cubic S-Curve entering perpendicular to each port!
        const dist = Math.hypot(p3.x - p0.x, p3.y - p0.y);
        const bend = Math.max(42, Math.min(130, dist * 0.42));
        const p1 = nudgeDir(p0, bend);
        const p2 = nudgeDir(p3, bend);
        const d = `M${p0.x.toFixed(1)} ${p0.y.toFixed(1)} C${p1.x.toFixed(1)} ${p1.y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}, ${p3.x.toFixed(1)} ${p3.y.toFixed(1)}`;
        const sample = (t) => {
          const mt = 1 - t;
          return {
            x: mt * mt * mt * p0.x + 3 * mt * mt * t * p1.x + 3 * mt * t * t * p2.x + t * t * t * p3.x,
            y: mt * mt * mt * p0.y + 3 * mt * mt * t * p1.y + 3 * mt * t * t * p2.y + t * t * t * p3.y
          };
        };
        return { d, p0, p3, labelPt: sample(lk.labelT ?? 0.5), sample };
      }

      const routeById = {};
      const routeMap = {};
      blueprint.LINKS.forEach((lk) => {
        const a = nodeMap[lk.from];
        const b = nodeMap[lk.to];
        if (!a || !b) return;

        const isDim = hlSet ? !(hlSet.has(lk.from) && hlSet.has(lk.to)) : false;
        const rt = routeLink(lk, a, b);
        routeById[lk.id] = rt;
        routeMap[`${lk.from}->${lk.to}`] = rt;

        const targetOverload = (sim.nodeLoads[lk.to] ?? 0) >= 95;
        let effectiveStyle = lk.style;
        if (cfg.clinicFrozen && (lk.from === 'patient_app' || lk.to === 'emergency_switch')) effectiveStyle = 'cut';
        else if (targetOverload && scenario.id === 'stress') effectiveStyle = 'cut';

        const markerMap = {
          solid: 'url(#arrow)',
          dashed: 'url(#arrow)',
          beat: 'url(#arrow-green)',
          swap: 'url(#arrow-amber)',
          cut: 'url(#arrow-red)'
        };

        layers.links.appendChild(svgEl('path', {
          d: rt.d,
          class: `link--${effectiveStyle}${isDim ? ' link--dim' : ''}`,
          'marker-end': markerMap[effectiveStyle] || 'url(#arrow)'
        }));

        // Crisp hardware port solder dot at source pin
        if (!isDim) {
          layers.links.appendChild(svgEl('circle', {
            cx: rt.p0.x.toFixed(1), cy: rt.p0.y.toFixed(1), r: 3.4,
            fill: 'var(--card-2)', stroke: effectiveStyle === 'beat' ? '#3ea34b' : effectiveStyle === 'swap' ? '#d98718' : effectiveStyle === 'cut' ? '#dc463e' : 'var(--ink)',
            'stroke-width': 1.5
          }));
        }

        if (lk.label && !isDim) {
          const pw = Math.max(60, lk.label.length * 5.7 + 14);
          const og = svgEl('g', { transform: `translate(${(rt.labelPt.x - pw / 2).toFixed(1)}, ${(rt.labelPt.y - 8.5).toFixed(1)})` });
          og.appendChild(svgEl('rect', { x: 0, y: 0, width: pw, height: 17, rx: 6, fill: 'var(--card-2)', stroke: 'var(--ink)', 'stroke-width': 1.15 }));
          og.appendChild(svgEl('text', { x: pw / 2, y: 11.5, 'text-anchor': 'middle', class: 'svg-link-pill' }, lk.label));
          layers.overlays.appendChild(og);
        }
      });

      // 4. Live Scenario Animated Packets Gliding Dead-Center on Exact Curves & Top Bus!
      const pktColors = { req: '#f3b47f', back: '#72c278', write: '#9174c7', swap: '#f0b24d', kill: '#dc463e' };
      (scenario.packets || []).forEach((pk) => {
        let sampleFn = null;
        if (pk.link && routeById[pk.link]) {
          sampleFn = routeById[pk.link].sample;
        } else if (pk.from && pk.to && nodeMap[pk.from] && nodeMap[pk.to]) {
          const directRt = routeMap[`${pk.from}->${pk.to}`];
          const revRt = routeMap[`${pk.to}->${pk.from}`];
          sampleFn = directRt ? directRt.sample : revRt ? (t) => revRt.sample(1 - t) : routeLink({ from: pk.from, to: pk.to }, nodeMap[pk.from], nodeMap[pk.to]).sample;
        }
        if (!sampleFn) return;

        const count = pk.count || 2;
        for (let i = 0; i < count; i++) {
          const isSq = pk.kind === 'write' || pk.kind === 'swap';
          const el = isSq
            ? svgEl('rect', { width: 10.5, height: 10.5, rx: 2.5, fill: pktColors[pk.kind] || '#f3b47f', stroke: 'var(--ink)', 'stroke-width': 1.5 })
            : svgEl('circle', { r: 5.5, fill: pktColors[pk.kind] || '#f3b47f', stroke: 'var(--ink)', 'stroke-width': 1.5 });
          layers.packets.appendChild(el);
          activePackets.push({
            el, isSq, sampleFn,
            t: i / count,
            speed: pk.speed || 0.42,
            bounce: Boolean(pk.bounce)
          });
        }

        if (pk.bounce) {
          const bp = sampleFn(0.62);
          const bg = svgEl('g', { transform: `translate(${bp.x.toFixed(1)}, ${bp.y.toFixed(1)})` });
          bg.appendChild(svgEl('circle', { r: 11.5, fill: '#dc463e', stroke: 'var(--ink)', 'stroke-width': 1.6 }));
          bg.appendChild(svgEl('text', { x: 0, y: 4.5, 'text-anchor': 'middle', fill: '#ffffff', 'font-size': 14, 'font-weight': 800, 'font-family': 'var(--font-mono)' }, '×'));
          layers.overlays.appendChild(bg);
        }
      });

      updatePackets(0);
    }

    function updatePackets(dt) {
      activePackets.forEach((p) => {
        if (!paused) p.t = (p.t + dt * p.speed) % 1;
        const prog = p.bounce ? (p.t < 0.62 ? p.t : 0.62 - (p.t - 0.62) * 1.15) : p.t;
        const clamped = Math.max(0.05, Math.min(0.95, prog));
        const pt = p.sampleFn(clamped);
        if (p.isSq) {
          p.el.setAttribute('x', (pt.x - 5.25).toFixed(1));
          p.el.setAttribute('y', (pt.y - 5.25).toFixed(1));
        } else {
          p.el.setAttribute('cx', pt.x.toFixed(1));
          p.el.setAttribute('cy', pt.y.toFixed(1));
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

    function replay() {
      activePackets.forEach((p, i) => { p.t = (i * 0.23) % 1; });
      paused = false;
    }

    function togglePause() {
      paused = !paused;
      return paused;
    }

    requestAnimationFrame(tick);

    return {
      render,
      replay,
      togglePause,
      zoomIn: () => setZoom(scale + 0.15),
      zoomOut: () => setZoom(scale - 0.15),
      resetView,
      isPaused: () => paused
    };
  }

  return { create };
})();
