/* ==========================================================================
   Dentist Clinic · Unified Single-Canvas Interactive SVG Engine
   Renders ALL 5 zones, ALL 20 detailed units, live overload meters, animated
   packets, click-to-inspect selection, smooth zoom & drag-to-pan.
   ========================================================================== */

window.MasterCanvas = (function () {
  const SVG_NS = 'http://www.w3.org/2000/svg';

  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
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
      scale = Math.max(0.6, Math.min(1.85, nextScale));
      applyTransform();
    }

    function resetView() {
      scale = 1.0;
      tx = 0;
      ty = 0;
      applyTransform();
    }

    // Drag-to-pan & wheel zoom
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
      const ratioX = 1560 / Math.max(1, rect.width);
      const ratioY = 880 / Math.max(1, rect.height);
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

    function drawNode(n, loadPct, isSelected, isDimmed) {
      const g = svgEl('g', {
        class: `svg-node${isSelected ? ' is-selected' : ''}`,
        transform: `translate(${n.x}, ${n.y})`,
        opacity: isDimmed ? '0.26' : '1',
        'data-node': n.id
      });

      const hw = Math.round(n.w / 2);
      const hh = Math.round(n.h / 2);
      const isOverload = loadPct >= 95;
      const isWarn = loadPct >= 70 && loadPct < 95;
      const fillGrad = isOverload ? 'url(#g-red-top)' : `url(#g-${n.color}-top)`;
      const strokeCol = isOverload ? '#dc463e' : isWarn ? '#c98218' : 'var(--edge)';

      // Selection ring
      g.appendChild(svgEl('rect', {
        x: -hw - 6, y: -hh - 6, width: n.w + 12, height: n.h + 12, rx: 14,
        class: 'node-select-ring'
      }));

      // Overload crimson halo
      if (isOverload) {
        g.appendChild(svgEl('rect', {
          x: -hw - 4, y: -hh - 4, width: n.w + 8, height: n.h + 8, rx: 13,
          class: 'node-overload-ring'
        }));
      }

      // Hard offset tactile drop shadow
      g.appendChild(svgEl('rect', {
        x: -hw + 3, y: -hh + 4, width: n.w, height: n.h, rx: 11,
        fill: 'var(--shadow-ink)'
      }));

      // Main 2.5D card body
      g.appendChild(svgEl('rect', {
        x: -hw, y: -hh, width: n.w, height: n.h, rx: 11,
        class: 'node-body',
        fill: fillGrad,
        stroke: strokeCol,
        'stroke-width': isOverload ? 2.2 : 1.65
      }));

      // Top highlight edge
      g.appendChild(svgEl('line', {
        x1: -hw + 10, y1: -hh + 3.5, x2: hw - 10, y2: -hh + 3.5,
        stroke: '#ffffff', 'stroke-width': 1.4, opacity: '0.42', 'stroke-linecap': 'round'
      }));

      // DB mini-cylinder badge for database nodes
      if (n.type === 'db') {
        const dbIcon = svgEl('g', { transform: `translate(${hw - 20}, ${-hh + 15})` });
        dbIcon.appendChild(svgEl('path', { d: 'M-8 -4 V6 C-8 9 8 9 8 6 V-4 Z', fill: 'var(--card-2)', stroke: 'var(--ink)', 'stroke-width': 1.2 }));
        dbIcon.appendChild(svgEl('ellipse', { cx: 0, cy: -4, rx: 8, ry: 3, fill: 'var(--card-2)', stroke: 'var(--ink)', 'stroke-width': 1.2 }));
        g.appendChild(dbIcon);
      }

      // Top-left floating pill badge
      if (n.badge) {
        const bw = Math.min(n.w - 88, Math.max(66, n.badge.length * 5.6 + 14));
        g.appendChild(svgEl('rect', {
          x: -hw + 10, y: -hh - 10, width: bw, height: 18, rx: 5,
          fill: isOverload ? '#dc463e' : 'var(--card-2)',
          stroke: 'var(--ink)', 'stroke-width': 1.2
        }));
        const bt = svgEl('text', {
          x: -hw + 10 + bw / 2, y: -hh + 2,
          'text-anchor': 'middle',
          class: 'svg-badge',
          fill: isOverload ? '#ffffff' : 'var(--ink)'
        });
        bt.textContent = isOverload ? 'OVERLOAD!' : n.badge;
        g.appendChild(bt);
      }

      // Top-right Live Load % Meter Pill (reacts dynamically to sliders!)
      const barCol = isOverload ? '#dc463e' : isWarn ? '#e09524' : '#3ea34b';
      const mg = svgEl('g', { transform: `translate(${hw - 78}, ${-hh - 10})` });
      mg.appendChild(svgEl('rect', { x: 0, y: 0, width: 70, height: 18, rx: 9, fill: 'var(--card-2)', stroke: 'var(--ink)', 'stroke-width': 1.2 }));
      mg.appendChild(svgEl('rect', { x: 5, y: 6, width: 30, height: 6, rx: 3, fill: 'var(--line)' }));
      mg.appendChild(svgEl('rect', { x: 5, y: 6, width: Math.max(3, (30 * Math.min(100, loadPct)) / 100), height: 6, rx: 3, fill: barCol }));
      const lt = svgEl('text', { x: 65, y: 12, 'text-anchor': 'end', class: 'svg-badge', 'font-size': '8.2' });
      lt.textContent = `${loadPct}%`;
      mg.appendChild(lt);
      g.appendChild(mg);

      // Node Title & Subtitle
      const titleEl = svgEl('text', { x: -hw + 12, y: -hh + 26, class: 'svg-title' });
      titleEl.textContent = n.title;
      g.appendChild(titleEl);

      const subEl = svgEl('text', { x: -hw + 12, y: -hh + 41, class: 'svg-sub' });
      subEl.textContent = n.sub;
      g.appendChild(subEl);

      // Divider rule
      g.appendChild(svgEl('line', {
        x1: -hw + 10, y1: -hh + 48, x2: hw - 10, y2: -hh + 48,
        stroke: 'var(--ink)', opacity: '0.16', 'stroke-width': 1
      }));

      // Detailed technical bullets inside the card
      (n.bullets || []).forEach((line, idx) => {
        const bl = svgEl('text', { x: -hw + 12, y: -hh + 64 + idx * 17, class: 'svg-bullet' });
        bl.textContent = `• ${line}`;
        g.appendChild(bl);
      });

      g.addEventListener('click', (e) => {
        e.stopPropagation();
        if (onSelectNode) onSelectNode(n.id);
      });

      return g;
    }

    function render({ blueprint, sim, scenario, selectedNodeId, lang }) {
      layers.zones.innerHTML = '';
      layers.links.innerHTML = '';
      layers.packets.innerHTML = '';
      layers.nodes.innerHTML = '';
      layers.overlays.innerHTML = '';
      activePackets = [];

      const hlSet = scenario.highlightNodes ? new Set(scenario.highlightNodes) : null;

      // 1. Zones
      blueprint.ZONES.forEach((z) => {
        layers.zones.appendChild(svgEl('rect', { x: z.x, y: z.y, width: z.w, height: z.h, rx: 14, class: 'zone-box' }));
        const lbl = svgEl('text', { x: z.x + 12, y: z.y + 19, class: 'zone-lbl' });
        lbl.textContent = z.label.en; // Keep SVG blueprint labels clean LTR mono
        layers.zones.appendChild(lbl);
      });

      // 2. Nodes
      const nodeMap = {};
      blueprint.NODES.forEach((n) => {
        nodeMap[n.id] = n;
        const load = sim.nodeLoads[n.id] ?? 20;
        const isDimmed = hlSet ? !hlSet.has(n.id) : false;
        layers.nodes.appendChild(drawNode(n, load, n.id === selectedNodeId, isDimmed));
      });

      // 3. Links
      blueprint.LINKS.forEach((lk) => {
        const a = nodeMap[lk.from];
        const b = nodeMap[lk.to];
        if (!a || !b) return;

        const isDim = hlSet ? !(hlSet.has(lk.from) && hlSet.has(lk.to)) : false;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 1;

        // Attach neatly to box edges
        const padA = Math.min(a.w / 2 + 2, dist * 0.42);
        const padB = Math.min(b.w / 2 + 5, dist * 0.42);
        const x1 = a.x + (dx / dist) * padA;
        const y1 = a.y + (dy / dist) * padA;
        const x2 = b.x - (dx / dist) * padB;
        const y2 = b.y - (dy / dist) * padB;

        const targetOverload = (sim.nodeLoads[lk.to] ?? 0) >= 95;
        const effectiveStyle = targetOverload && scenario.id === 'stress' ? 'cut' : lk.style;
        const markerMap = {
          solid: 'url(#arrow)',
          dashed: 'url(#arrow)',
          beat: 'url(#arrow-green)',
          cut: 'url(#arrow-red)'
        };

        layers.links.appendChild(svgEl('line', {
          x1, y1, x2, y2,
          class: `link--${effectiveStyle}${isDim ? ' link--dim' : ''}`,
          'marker-end': markerMap[effectiveStyle] || 'url(#arrow)'
        }));

        if (lk.label && !isDim) {
          const mx = (x1 + x2) / 2;
          const my = (y1 + y2) / 2 - 11;
          const pw = Math.max(58, lk.label.length * 5.6 + 12);
          const og = svgEl('g', { transform: `translate(${mx - pw / 2}, ${my - 8})` });
          og.appendChild(svgEl('rect', { x: 0, y: 0, width: pw, height: 16, rx: 5, fill: 'var(--card-2)', stroke: 'var(--ink)', 'stroke-width': 1 }));
          const lt = svgEl('text', { x: pw / 2, y: 11, 'text-anchor': 'middle', class: 'svg-link-pill' });
          lt.textContent = lk.label;
          og.appendChild(lt);
          layers.overlays.appendChild(og);
        }
      });

      // 4. Live Scenario Packets
      const pktColors = { req: '#f3b47f', back: '#9fd28f', write: '#8a73b8', kill: '#dc463e' };
      (scenario.packets || []).forEach((pk) => {
        const a = nodeMap[pk.from];
        const b = nodeMap[pk.to];
        if (!a || !b) return;

        const count = pk.count || 2;
        for (let i = 0; i < count; i++) {
          const isSq = pk.kind === 'write';
          const el = isSq
            ? svgEl('rect', { width: 9.5, height: 9.5, rx: 2, fill: pktColors[pk.kind] || '#f3b47f', stroke: 'var(--ink)', 'stroke-width': 1.4 })
            : svgEl('circle', { r: 5, fill: pktColors[pk.kind] || '#f3b47f', stroke: 'var(--ink)', 'stroke-width': 1.4 });
          layers.packets.appendChild(el);
          activePackets.push({
            el, isSq,
            x1: a.x, y1: a.y,
            x2: b.x, y2: b.y,
            t: i / count,
            speed: pk.speed || 0.45,
            bounce: Boolean(pk.bounce)
          });
        }

        if (pk.bounce) {
          const bx = a.x + (b.x - a.x) * 0.68;
          const by = a.y + (b.y - a.y) * 0.68;
          const bg = svgEl('g', { transform: `translate(${bx}, ${by})` });
          bg.appendChild(svgEl('circle', { r: 10, fill: '#dc463e', stroke: 'var(--ink)', 'stroke-width': 1.5 }));
          const xt = svgEl('text', { x: 0, y: 4, 'text-anchor': 'middle', fill: '#ffffff', 'font-size': '13', 'font-weight': '800', 'font-family': 'var(--font-mono)' });
          xt.textContent = '×';
          bg.appendChild(xt);
          layers.overlays.appendChild(bg);
        }
      });

      updatePackets(0);
    }

    function updatePackets(dt) {
      activePackets.forEach((p) => {
        if (!paused) p.t = (p.t + dt * p.speed) % 1;
        const prog = p.bounce ? (p.t < 0.68 ? p.t : 0.68 - (p.t - 0.68) * 1.1) : p.t;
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
