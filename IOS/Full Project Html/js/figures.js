/* ==========================================================================
   Physics Final Study Platform — Figures and diagrams
   All SVG figures are hand-built locally; a few scanned SAAT figures are
   cropped from the original SAAT PDF and stored in assets/figures/saat/.
   ========================================================================== */
(function () {
  'use strict';

  const PP = (window.PhysicsPrep = window.PhysicsPrep || {});
  const C = {
    wire: '#CBD5E1',
    cyan: '#38BDF8',
    indigo: '#818CF8',
    amber: '#FBBF24',
    red: '#F87171',
    green: '#4ADE80',
    slate: '#94A3B8',
    dim: '#64748B',
    white: '#F8FAFC',
    orange: '#FB923C'
  };
  const SANS = 'Segoe UI, system-ui, -apple-system, sans-serif';
  const MATH = 'Cambria Math, Cambria, Georgia, serif';

  function svg(w, h, body, label, cls) {
    return `<svg class="diagram-svg ${cls || ''}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${escAttr(label || 'Physics diagram')}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  }

  function escAttr(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function txt(x, y, s, o) {
    o = o || {};
    return `<text x="${x}" y="${y}" fill="${o.fill || C.white}" font-size="${o.size || 15}" font-weight="${o.weight || 600}" text-anchor="${o.anchor || 'middle'}" font-family="${o.math ? MATH : SANS}" ${o.style ? `font-style="${o.style}"` : ''} ${o.opacity ? `opacity="${o.opacity}"` : ''}>${s}</text>`;
  }

  function arrow(x1, y1, x2, y2, color, width, head) {
    color = color || C.cyan; width = width || 2.3; head = head || 8;
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const bx = x2 - head * Math.cos(ang);
    const by = y2 - head * Math.sin(ang);
    const nx = Math.sin(ang), ny = -Math.cos(ang);
    const p2 = `${(bx + head * 0.46 * nx).toFixed(1)},${(by + head * 0.46 * ny).toFixed(1)}`;
    const p3 = `${(bx - head * 0.46 * nx).toFixed(1)},${(by - head * 0.46 * ny).toFixed(1)}`;
    return `<line x1="${x1}" y1="${y1}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`;
  }

  function line(x1, y1, x2, y2, color, width, dash) {
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color || C.wire}" stroke-width="${width || 2.4}" stroke-linecap="round" ${dash ? `stroke-dasharray="${dash}"` : ''}/>`;
  }

  function path(d, color, width, fill, dash) {
    return `<path d="${d}" fill="${fill || 'none'}" stroke="${color || C.wire}" stroke-width="${width || 2.4}" stroke-linecap="round" stroke-linejoin="round" ${dash ? `stroke-dasharray="${dash}"` : ''}/>`;
  }

  function circle(cx, cy, r, fill, stroke, width) {
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill || 'none'}" stroke="${stroke || C.wire}" stroke-width="${width || 2.4}"/>`;
  }

  function resH(x1, x2, y, color, amp) {
    color = color || C.wire; amp = amp || 9;
    const n = 6, seg = (x2 - x1) / (n * 2);
    let d = `M ${x1} ${y}`;
    for (let i = 0; i < n; i += 1) {
      d += ` L ${(x1 + seg * (2 * i + 1)).toFixed(1)} ${y - amp} L ${(x1 + seg * (2 * i + 2)).toFixed(1)} ${y + amp}`;
    }
    d += ` L ${x2} ${y}`;
    return path(d, color, 2.6);
  }

  function resV(x, y1, y2, color, amp) {
    color = color || C.wire; amp = amp || 9;
    const n = 6, seg = (y2 - y1) / (n * 2);
    let d = `M ${x} ${y1}`;
    for (let i = 0; i < n; i += 1) {
      d += ` L ${x - amp} ${(y1 + seg * (2 * i + 1)).toFixed(1)} L ${x + amp} ${(y1 + seg * (2 * i + 2)).toFixed(1)}`;
    }
    d += ` L ${x} ${y2}`;
    return path(d, color, 2.6);
  }

  function batteryH(cx, y, scale) {
    const k = scale || 1;
    return `<line x1="${cx - 5 * k}" y1="${y - 16 * k}" x2="${cx - 5 * k}" y2="${y + 16 * k}" stroke="${C.wire}" stroke-width="${2.6 * k}" stroke-linecap="round"/><line x1="${cx + 5 * k}" y1="${y - 9 * k}" x2="${cx + 5 * k}" y2="${y + 9 * k}" stroke="${C.wire}" stroke-width="${5 * k}" stroke-linecap="round"/>`;
  }

  function batteryV(x, cy, scale) {
    const k = scale || 1;
    return `<line x1="${x - 16 * k}" y1="${cy - 5 * k}" x2="${x + 16 * k}" y2="${cy - 5 * k}" stroke="${C.wire}" stroke-width="${2.6 * k}" stroke-linecap="round"/><line x1="${x - 9 * k}" y1="${cy + 5 * k}" x2="${x + 9 * k}" y2="${cy + 5 * k}" stroke="${C.wire}" stroke-width="${5 * k}" stroke-linecap="round"/>`;
  }

  function lamp(cx, cy, r, color) {
    r = r || 14; color = color || C.wire;
    return `${circle(cx, cy, r, 'rgba(56,189,248,0.14)', color, 2.4)}<line x1="${cx - r * 0.62}" y1="${cy - r * 0.62}" x2="${cx + r * 0.62}" y2="${cy + r * 0.62}" stroke="${color}" stroke-width="2"/><line x1="${cx + r * 0.62}" y1="${cy - r * 0.62}" x2="${cx - r * 0.62}" y2="${cy + r * 0.62}" stroke="${color}" stroke-width="2"/>`;
  }

  function meter(cx, cy, letter, r) {
    r = r || 15;
    return `${circle(cx, cy, r, 'rgba(56,189,248,0.28)', C.cyan, 2.2)}${txt(cx, cy + 5, letter, { size: 14, weight: 800, fill: '#E0F2FE' })}`;
  }

  function cell(cx, cy, letter, labelColor) {
    return `${txt(cx, cy, letter, { size: 13, weight: 800, fill: labelColor || C.indigo, anchor: 'start' })}`;
  }

  function plusSigns(xs, y, color, size) {
    return xs.map((x) => txt(x, y, '+', { fill: color || C.red, size: size || 20, weight: 800 })).join('');
  }

  function dots(x, y, count, gap, r, color) {
    let out = '';
    for (let i = 0; i < count; i += 1) {
      out += circle(x - ((count - 1) * gap) / 2 + i * gap, y, r || 2.4, color || C.cyan, 'none', 0);
    }
    return out;
  }

  function sinePath(x0, x1, yMid, amp, cycles, color, width) {
    const pts = [];
    const steps = 100;
    for (let i = 0; i <= steps; i += 1) {
      const t = i / steps;
      const x = x0 + (x1 - x0) * t;
      const y = yMid - amp * Math.sin(t * Math.PI * 2 * cycles);
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return `<polyline points="${pts.join(' ')}" fill="none" stroke="${color || C.cyan}" stroke-width="${width || 3}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }

  /* ======================================================================
     Lesson diagrams
     ====================================================================== */

  function figFieldLines() {
    let b = '';
    const cx = 170, cy = 140;
    const cx2 = 510;
    for (let i = 0; i < 8; i += 1) {
      const a = (i * Math.PI) / 4;
      const r1 = 34, r2 = 92;
      b += arrow(cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), cx + r2 * Math.cos(a), cy + r2 * Math.sin(a), C.red, 2.4, 9);
      b += arrow(cx2 + r2 * Math.cos(a), cy + r2 * Math.sin(a), cx2 + r1 * Math.cos(a), cy + r1 * Math.sin(a), C.cyan, 2.4, 9);
    }
    b += circle(cx, cy, 25, 'rgba(248,113,113,0.18)', C.red, 2.8) + txt(cx, cy + 9, '+', { size: 32, weight: 800, fill: '#FECACA' });
    b += circle(cx2, cy, 25, 'rgba(56,189,248,0.18)', C.cyan, 2.8) + txt(cx2, cy + 7, '−', { size: 34, weight: 800, fill: '#BAE6FD' });
    b += txt(cx, 265, 'Positive charge: lines point away', { fill: C.slate, size: 14, weight: 600 });
    b += txt(cx2, 265, 'Negative charge: lines point inward', { fill: C.slate, size: 14, weight: 600 });
    return svg(680, 290, b, 'Electric field lines around positive and negative point charges');
  }

  function figFieldPairs() {
    let b = '';
    // Unlike pair
    const p1x = 150, p2x = 330, y = 130;
    b += circle(p1x, y, 22, 'rgba(248,113,113,0.16)', C.red, 2.6) + txt(p1x, y + 8, '+', { size: 28, weight: 800, fill: '#FECACA' });
    b += circle(p2x, y, 22, 'rgba(56,189,248,0.16)', C.cyan, 2.6) + txt(p2x, y + 6, '−', { size: 30, weight: 800, fill: '#BAE6FD' });
    b += arrow(p1x + 28, y, p2x - 28, y, C.indigo, 2.2, 8);
    b += path(`M ${p1x} ${y - 26} C ${p1x + 45} ${y - 95}, ${p2x - 45} ${y - 95}, ${p2x} ${y - 26}`, C.indigo, 2.2);
    b += arrow(p2x - 44, y - 70, p2x - 22, y - 46, C.indigo, 2.0, 8);
    b += path(`M ${p1x} ${y + 26} C ${p1x + 45} ${y + 95}, ${p2x - 45} ${y + 95}, ${p2x} ${y + 26}`, C.indigo, 2.2);
    b += arrow(p1x + 22, y + 47, p1x + 45, y + 70, C.indigo, 2.0, 8);
    b += arrow(p1x - 28, y - 10, p1x - 82, y - 45, C.red, 2.0, 8);
    b += arrow(p1x - 28, y + 10, p1x - 82, y + 45, C.red, 2.0, 8);
    b += arrow(p2x + 28, y - 10, p2x + 82, y - 45, C.cyan, 2.0, 8);
    b += arrow(p2x + 28, y + 10, p2x + 82, y + 45, C.cyan, 2.0, 8);
    b += txt(240, 260, 'Unlike charges: lines join + to −', { fill: C.slate, size: 14 });
    // Like pair
    const q1x = 510, q2x = 650;
    b += circle(q1x, y, 22, 'rgba(248,113,113,0.16)', C.red, 2.6) + txt(q1x, y + 8, '+', { size: 28, weight: 800, fill: '#FECACA' });
    b += circle(q2x, y, 22, 'rgba(248,113,113,0.16)', C.red, 2.6) + txt(q2x, y + 8, '+', { size: 28, weight: 800, fill: '#FECACA' });
    b += path(`M ${q1x} ${y - 26} C ${q1x - 30} ${y - 100}, ${q1x - 90} ${y - 100}, ${q1x - 95} ${y - 40}`, C.red, 2.2) + arrow(q1x - 92, y - 62, q1x - 88, y - 38, C.red, 2, 8);
    b += path(`M ${q1x} ${y + 26} C ${q1x - 30} ${y + 100}, ${q1x - 90} ${y + 100}, ${q1x - 95} ${y + 40}`, C.red, 2.2) + arrow(q1x - 92, y + 62, q1x - 88, y + 38, C.red, 2, 8);
    b += path(`M ${q2x} ${y - 26} C ${q2x + 30} ${y - 100}, ${q2x + 90} ${y - 100}, ${q2x + 95} ${y - 40}`, C.red, 2.2) + arrow(q2x + 92, y - 62, q2x + 88, y - 38, C.red, 2, 8);
    b += path(`M ${q2x} ${y + 26} C ${q2x + 30} ${y + 100}, ${q2x + 90} ${y + 100}, ${q2x + 95} ${y + 40}`, C.red, 2.2) + arrow(q2x + 92, y + 62, q2x + 88, y + 38, C.red, 2, 8);
    b += path(`M ${q1x + 30} ${y - 4} C ${q1x + 55} ${y - 44}, ${q2x - 55} ${y - 44}, ${q2x - 30} ${y - 4}`, C.red, 2.2) + arrow(q1x + 45, y - 27, q1x + 68, y - 32, C.red, 2, 8);
    b += path(`M ${q1x + 30} ${y + 4} C ${q1x + 55} ${y + 44}, ${q2x - 55} ${y + 44}, ${q2x - 30} ${y + 4}`, C.red, 2.2) + arrow(q2x - 45, y + 27, q2x - 68, y + 32, C.red, 2, 8);
    b += txt(580, 260, 'Like charges: lines bend away — no field at midpoint', { fill: C.slate, size: 14 });
    return svg(740, 290, b, 'Electric field lines for unlike and like charges');
  }

  function figUniformField() {
    let b = '';
    b += line(110, 58, 590, 58, C.red, 6) + line(110, 232, 590, 232, C.cyan, 6);
    b += plusSigns([150, 200, 250, 300, 350, 400, 450, 500, 550], 43, C.red, 18);
    for (let i = 0; i < 8; i += 1) {
      b += txt(150 + i * 50, 256, '−', { fill: C.cyan, size: 21, weight: 800 });
    }
    [180, 280, 380, 480].forEach((x) => { b += arrow(x, 66, x, 224, C.slate, 2.2, 9); });
    b += txt(565, 150, 'E', { fill: C.white, size: 22, weight: 700, math: true, style: 'italic' });
    return svg(700, 290, b, 'Uniform electric field between two oppositely charged parallel plates');
  }

  function figCapacitor() {
    let b = '';
    b += line(250, 55, 250, 225, C.red, 7) + line(430, 55, 430, 225, C.cyan, 7);
    for (let y = 78; y <= 210; y += 33) { b += arrow(268, y, 408, y, C.indigo, 2.2, 9); }
    b += txt(205, 50, '+Q', { fill: C.red, size: 20, math: true });
    b += txt(475, 50, '−Q', { fill: C.cyan, size: 20, math: true });
    b += txt(340, 180, 'E', { fill: C.white, size: 21, math: true, style: 'italic' });
    b += txt(120, 145, 'Area A', { fill: C.slate, size: 14 });
    b += txt(560, 145, 'Plate separation d', { fill: C.slate, size: 14 });
    return svg(680, 280, b, 'Parallel plate capacitor with electric field between plates');
  }

  function figCircuitMeters() {
    let b = '';
    // Outer loop
    b += path('M 110 250 H 430 V 70 H 110 Z', C.wire, 2.6);
    // battery bottom
    b += `<rect x="236" y="242" width="46" height="16" fill="#171F2E"/>` + batteryH(260, 250, 1.1);
    // resistor top
    b += resH(200, 320, 70, C.wire, 9) + txt(260, 48, 'R', { fill: C.white, size: 18, math: true, style: 'italic' });
    // ammeter left
    b += `<rect x="88" y="146" width="44" height="30" fill="#171F2E"/>` + meter(110, 160, 'A');
    b += txt(70, 200, 'A', { fill: C.cyan, size: 18, weight: 750 }) + txt(70, 218, 'series', { fill: C.slate, size: 12, anchor: 'start' });
    // voltmeter branch above resistor
    b += path('M 190 70 V 28 H 330 V 70', C.cyan, 2.2);
    b += circle(190, 70, 4, C.cyan, 'none', 0) + circle(330, 70, 4, C.cyan, 'none', 0);
    b += `<rect x="236" y="10" width="48" height="34" fill="#171F2E"/>` + meter(260, 28, 'V');
    b += txt(390, 28, 'V across R', { fill: C.cyan, size: 14, anchor: 'start' });
    b += txt(260, 285, 'Ammeter: current THROUGH (series)  ·  Voltmeter: voltage ACROSS (parallel)', { fill: C.slate, size: 13, weight: 550 });
    return svg(580, 300, b, 'Circuit diagram with an ammeter in series and a voltmeter in parallel with a resistor');
  }

  function figOhmicGraph() {
    let b = '';
    const ox = 80, oy = 245;
    b += line(ox, oy, 520, oy, C.slate, 2) + line(ox, oy, ox, 35, C.slate, 2);
    b += txt(525, oy + 22, 'Current I (A)', { fill: C.slate, size: 13, anchor: 'end' });
    b += txt(ox - 12, 28, 'Voltage V (V)', { fill: C.slate, size: 13, anchor: 'start' });
    b += arrow(ox, oy, 510, oy, C.slate, 2, 8) + arrow(ox, oy, ox, 45, C.slate, 2, 8);
    b += path(`M ${ox} ${oy} L 360 51`, C.cyan, 3) + path(`M ${ox} ${oy} L 490 135`, C.indigo, 3);
    b += txt(345, 42, 'smaller R: steeper', { fill: C.cyan, size: 13, anchor: 'end' });
    b += txt(500, 168, 'larger R: less steep', { fill: C.indigo, size: 13, anchor: 'end' });
    b += txt(300, 282, 'For a fixed resistor, V/I is constant — the graph is a straight line through the origin.', { fill: C.slate, size: 13, weight: 550 });
    return svg(600, 300, b, 'Voltage versus current graph showing two resistors with different constant resistances');
  }

  function figSeriesParallel() {
    let b = '';
    // Series
    b += txt(190, 30, 'Series', { fill: C.white, size: 17, weight: 700 });
    b += path('M 70 90 H 310 V 230 H 70 Z', C.wire, 2.6);
    b += `<rect x="170" y="222" width="40" height="16" fill="#171F2E"/>` + batteryH(190, 230, 1);
    b += `<rect x="108" y="83" width="58" height="16" fill="#171F2E"/>` + resH(110, 164, 90, C.wire, 8);
    b += `<rect x="208" y="83" width="58" height="16" fill="#171F2E"/>` + resH(210, 264, 90, C.wire, 8);
    b += txt(137, 66, 'R₁', { fill: C.cyan, size: 15 }) + txt(237, 66, 'R₂', { fill: C.cyan, size: 15 });
    b += txt(190, 270, 'One path · same current · voltages add', { fill: C.slate, size: 13 });
    // Parallel
    b += txt(560, 30, 'Parallel', { fill: C.white, size: 17, weight: 700 });
    b += path('M 440 90 H 680 V 230 H 440 Z', C.wire, 2.6);
    b += `<rect x="540" y="222" width="40" height="16" fill="#171F2E"/>` + batteryH(560, 230, 1);
    b += line(500, 90, 500, 230, C.wire, 2.6) + line(620, 90, 620, 230, C.wire, 2.6);
    b += `<rect x="492" y="142" width="16" height="48" fill="#171F2E"/>` + resV(500, 140, 192, C.wire, 8);
    b += `<rect x="612" y="142" width="16" height="48" fill="#171F2E"/>` + resV(620, 140, 192, C.wire, 8);
    b += circle(500, 90, 4, C.cyan, 'none', 0) + circle(620, 90, 4, C.cyan, 'none', 0) + circle(500, 230, 4, C.cyan, 'none', 0) + circle(620, 230, 4, C.cyan, 'none', 0);
    b += txt(470, 172, 'R₁', { fill: C.cyan, size: 15 }) + txt(652, 172, 'R₂', { fill: C.cyan, size: 15 });
    b += txt(560, 270, 'Several paths · same voltage · currents add', { fill: C.slate, size: 13 });
    return svg(750, 290, b, 'Comparison of a series circuit and a parallel circuit');
  }

  function figBarMagnet() {
    let b = '';
    b += `<rect x="300" y="104" width="85" height="62" rx="5" fill="rgba(248,113,113,0.28)" stroke="${C.red}" stroke-width="2.6"/>`;
    b += `<rect x="385" y="104" width="85" height="62" rx="5" fill="rgba(56,189,248,0.24)" stroke="${C.cyan}" stroke-width="2.6"/>`;
    b += txt(342, 143, 'N', { size: 27, weight: 800, fill: '#FECACA' }) + txt(428, 143, 'S', { size: 27, weight: 800, fill: '#BAE6FD' });
    b += path('M 385 100 C 420 8, 520 8, 550 135', C.cyan, 2.3) + arrow(536, 90, 552, 128, C.cyan, 2.2, 9);
    b += path('M 385 170 C 425 255, 520 255, 550 140', C.cyan, 2.3) + arrow(535, 220, 551, 178, C.cyan, 2.2, 9);
    b += path('M 385 92 C 450 -20, 610 -10, 610 135', C.indigo, 2.2) + arrow(606, 80, 612, 125, C.indigo, 2.2, 9);
    b += path('M 385 178 C 450 290, 610 280, 610 138', C.indigo, 2.2) + arrow(606, 230, 612, 185, C.indigo, 2.2, 9);
    b += path('M 300 100 C 250 40, 180 40, 140 135', C.red, 2.2);
    b += path('M 300 170 C 250 230, 180 230, 140 140', C.red, 2.2);
    b += txt(150, 78, 'Field lines leave N', { fill: C.slate, size: 13, anchor: 'start' });
    b += txt(590, 286, '…and enter S outside the magnet', { fill: C.slate, size: 13, anchor: 'end' });
    return svg(720, 300, b, 'Magnetic field lines around a bar magnet leaving the north pole and entering the south pole');
  }

  function figRightHandWire() {
    let b = '';
    b += line(260, 290, 260, 28, C.amber, 5);
    b += arrow(260, 200, 260, 95, C.amber, 4.5, 16);
    b += txt(290, 86, 'I (conventional current)', { fill: C.amber, size: 15, anchor: 'start' });
    b += `<ellipse cx="260" cy="160" rx="115" ry="42" fill="none" stroke="${C.cyan}" stroke-width="2.4"/>`;
    b += `<ellipse cx="260" cy="160" rx="78" ry="28" fill="none" stroke="${C.cyan}" stroke-width="2.2" opacity="0.8"/>`;
    b += arrow(352, 185, 364, 170, C.cyan, 2.2, 9);
    b += arrow(294, 148, 310, 139, C.cyan, 2.2, 8);
    b += txt(410, 152, 'B', { fill: C.cyan, size: 22, math: true, style: 'italic' });
    b += txt(420, 175, 'circles around wire', { fill: C.slate, size: 12, anchor: 'start' });
    b += txt(260, 312, 'Right-hand rule 1: thumb along I, curled fingers show B', { fill: C.slate, size: 13, weight: 600 });
    return svg(620, 330, b, 'Right-hand rule for the circular magnetic field around a current-carrying wire');
  }

  function figMotor(isGenerator) {
    let b = '';
    b += `<rect x="70" y="60" width="70" height="120" rx="8" fill="rgba(248,113,113,0.24)" stroke="${C.red}" stroke-width="2.4"/>` + txt(105, 130, 'N', { size: 28, weight: 800, fill: '#FECACA' });
    b += `<rect x="500" y="60" width="70" height="120" rx="8" fill="rgba(56,189,248,0.22)" stroke="${C.cyan}" stroke-width="2.4"/>` + txt(535, 130, 'S', { size: 28, weight: 800, fill: '#BAE6FD' });
    // coil
    b += `<rect x="230" y="72" width="180" height="100" fill="rgba(251,191,36,0.06)" stroke="${C.amber}" stroke-width="4" rx="3"/>`;
    b += line(320, 172, 320, 208, C.amber, 3.4) + line(320, 172, 320, 208, C.amber, 3.4);
    b += txt(320, 55, isGenerator ? 'coil rotates in field' : 'armature (coil)', { fill: C.amber, size: 14 });
    // field lines
    for (let y = 80; y <= 160; y += 26) { b += arrow(148, y, 220, y, C.slate, 1.8, 7); b += arrow(420, y, 492, y, C.slate, 1.8, 7); }
    if (isGenerator) {
      b += `<ellipse cx="292" cy="222" rx="24" ry="9" fill="none" stroke="${C.cyan}" stroke-width="2.6"/>`;
      b += `<ellipse cx="348" cy="222" rx="24" ry="9" fill="none" stroke="${C.cyan}" stroke-width="2.6"/>`;
      b += path('M 292 231 V 262 H 252 V 286', C.wire, 2.2);
      b += path('M 348 231 V 262 H 388 V 286', C.wire, 2.2);
      b += path('M 252 286 H 300 M 340 286 H 388', C.wire, 2.2);
      b += circle(320, 286, 18, 'rgba(251,191,36,0.16)', C.amber, 2.4) + txt(320, 292, '○', { fill: C.amber, size: 20 });
      b += txt(430, 222, 'slip rings', { fill: C.cyan, size: 13, anchor: 'start' });
      b += txt(430, 284, 'lamp / load', { fill: C.slate, size: 13, anchor: 'start' });
      b += txt(320, 330, 'Generator: mechanical energy in → electrical energy out', { fill: C.slate, size: 13.5, weight: 600 });
    } else {
      b += line(290, 208, 350, 208, C.wire, 4);
      b += line(298, 214, 342, 214, C.wire, 4);
      b += `<rect x="300" y="203" width="40" height="16" fill="#171F2E"/>` + batteryH(320, 211, 0.9);
      b += txt(320, 250, 'split-ring commutator', { fill: C.cyan, size: 13 });
      b += txt(320, 330, 'Motor: electrical energy in → mechanical energy out', { fill: C.slate, size: 13.5, weight: 600 });
    }
    return svg(640, 350, b, isGenerator ? 'Simple AC generator with coil, slip rings and lamp' : 'Simple DC electric motor with coil, split-ring commutator and battery');
  }

  function figTransformer() {
    let b = '';
    // iron core
    b += `<rect x="190" y="44" width="150" height="26" rx="4" fill="#475569" opacity="0.9"/>`;
    b += `<rect x="190" y="238" width="150" height="26" rx="4" fill="#475569" opacity="0.9"/>`;
    b += `<rect x="190" y="46" width="24" height="236" rx="4" fill="#475569" opacity="0.9"/>`;
    b += `<rect x="316" y="46" width="24" height="236" rx="4" fill="#475569" opacity="0.9"/>`;
    // primary coils
    [92, 128, 164, 200].forEach((y) => { b += `<path d="M 128 ${y + 12} C 128 ${y - 8}, 170 ${y - 8}, 170 ${y + 12}" fill="none" stroke="${C.amber}" stroke-width="4"/>`; });
    // secondary coils
    [86, 112, 138, 164, 190, 216, 242, 268].forEach((y) => { b += `<path d="M 360 ${y + 10} C 360 ${y - 7}, 392 ${y - 7}, 392 ${y + 10}" fill="none" stroke="${C.cyan}" stroke-width="4"/>`; });
    b += line(60, 152, 148, 152, C.amber, 2.4) + line(148, 152, 148, 152, C.amber, 2.4);
    b += txt(150, 300, 'Primary (Nₚ turns)', { fill: C.amber, size: 14 });
    b += txt(390, 300, 'Secondary (Nₛ turns)', { fill: C.cyan, size: 14 });
    b += txt(150, 324, 'Vₚ, Iₚ', { fill: C.slate, size: 14, math: true });
    b += txt(390, 324, 'Vₛ, Iₛ', { fill: C.slate, size: 14, math: true });
    b += txt(270, 362, 'Vₛ / Vₚ = Nₛ / Nₚ  ·  ideal: VₚIₚ = VₛIₛ', { fill: C.white, size: 15, math: true });
    return svg(540, 382, b, 'Ideal transformer with primary and secondary coils on an iron core');
  }

  function figAcWave() {
    let b = '';
    const x0 = 70, x1 = 610, ym = 140, amp = 82;
    b += line(x0, ym, x1 + 15, ym, C.dim, 1.6, '5 6');
    b += arrow(x0, 222, x1 + 15, 222, C.slate, 2, 8) + arrow(x0, 222, x0, 28, C.slate, 2, 8);
    b += sinePath(x0, x1, ym, amp, 2, C.cyan, 3.2);
    b += line(x0 + (x1 - x0) * 0.125, ym - amp, x0 + (x1 - x0) * 0.125 + 0, ym, C.amber, 1.5, '4 5');
    b += line(x0 + (x1 - x0) * 0.125, ym - amp, x0 - 10, ym - amp, C.amber, 1.5, '4 5');
    b += circle(x0 + (x1 - x0) * 0.125, ym - amp, 4, C.amber, 'none', 0);
    b += txt(x0 + 22, ym - amp - 10, 'Vmax = 170 V', { fill: C.amber, size: 14, anchor: 'start' });
    b += txt(x1 - 4, ym + 24, 't', { fill: C.slate, size: 16, math: true, style: 'italic' });
    b += txt(x0 - 12, 36, 'V', { fill: C.slate, size: 16, math: true, style: 'italic' });
    b += txt(330, 272, 'Veff = 0.707 Vmax = 120 V  ·  Pavg = ½ Pmax = Ieff Veff', { fill: C.slate, size: 13.5, weight: 600 });
    return svg(660, 290, b, 'Sinusoidal alternating voltage wave with peak and effective values');
  }

  function figLenz() {
    let b = '';
    b += `<rect x="80" y="108" width="70" height="74" rx="6" fill="rgba(56,189,248,0.24)" stroke="${C.cyan}" stroke-width="2.6"/>` + txt(115, 155, 'S', { fill: '#BAE6FD', size: 26, weight: 800 });
    b += `<rect x="150" y="108" width="70" height="74" rx="6" fill="rgba(248,113,113,0.26)" stroke="${C.red}" stroke-width="2.6"/>` + txt(185, 155, 'N', { fill: '#FECACA', size: 26, weight: 800 });
    b += arrow(245, 200, 340, 200, C.amber, 3.4, 12) + txt(292, 230, 'motion', { fill: C.amber, size: 14 });
    // coil
    [420, 445, 470, 495, 520].forEach((x) => { b += `<ellipse cx="${x}" cy="145" rx="13" ry="55" fill="none" stroke="${C.indigo}" stroke-width="4"/>`; });
    b += txt(470, 70, 'Coil', { fill: C.indigo, size: 15 });
    b += txt(392, 110, 'induced N', { fill: C.red, size: 13, anchor: 'end' });
    b += arrow(380, 92, 404, 92, C.red, 2.2, 8);
    b += txt(560, 145, 'opposes', { fill: C.slate, size: 13, anchor: 'start' });
    b += txt(560, 165, 'the change', { fill: C.slate, size: 13, anchor: 'start' });
    b += txt(320, 285, "Lenz's law: the induced current's field opposes the change that caused it", { fill: C.slate, size: 13.5, weight: 600 });
    return svg(680, 300, b, "Lenz's law: a magnet pushed into a coil induces a current whose field opposes the motion");
  }

  /* ======================================================================
     SAAT figures
     ====================================================================== */

  function fig721() {
    let b = '';
    b += arrow(80, 150, 520, 150, C.slate, 2.2, 9) + arrow(145, 170, 145, 48, C.slate, 2.2, 9);
    b += txt(533, 144, '+x', { fill: C.slate, size: 16, math: true });
    b += txt(145, 38, '+y', { fill: C.slate, size: 16, math: true });
    b += line(130, 150, 130, 160, C.slate, 2) + line(360, 150, 360, 160, C.slate, 2);
    b += txt(130, 180, '0', { fill: C.slate, size: 15 });
    b += txt(245, 180, '2', { fill: C.slate, size: 15 });
    b += txt(360, 180, '4', { fill: C.slate, size: 15 });
    b += circle(130, 150, 6.5, C.orange, 'none', 0) + circle(360, 150, 6.5, C.orange, 'none', 0);
    b += txt(100, 132, '+q_b', { fill: C.white, size: 17, math: true, style: 'italic' });
    b += txt(360, 126, '−q_a', { fill: C.white, size: 17, math: true, style: 'italic' });
    return svg(560, 200, b, 'x-axis with charge +q_b at 0 and charge −q_a at 4');
  }

  function fig725() {
    let b = '';
    const y = 95;
    b += line(100, y, 460, y, C.wire, 2.4);
    b += circle(100, y, 10, C.orange, 'none', 0) + circle(460, y, 10, C.orange, 'none', 0);
    b += txt(92, 70, 'Q₁ = 8 × 10⁻⁶ C', { fill: C.white, size: 16, math: true, anchor: 'middle' });
    b += txt(468, 70, 'Q₂ = 8 × 10⁻⁶ C', { fill: C.white, size: 16, math: true, anchor: 'middle' });
    b += circle(280, y, 5, C.white, 'none', 0);
    b += txt(280, 68, 'A', { fill: C.white, size: 19, weight: 750, math: true, style: 'italic' });
    b += txt(190, 132, '3 cm', { fill: C.white, size: 17, math: true });
    b += txt(370, 132, '3 cm', { fill: C.white, size: 17, math: true });
    return svg(560, 155, b, 'Two charges Q1 and Q2 of 8 × 10⁻⁶ C each, with point A at 3 cm from each');
  }

  function fig737() {
    let b = '';
    b += line(125, 62, 620, 62, C.red, 6) + line(125, 168, 620, 168, C.cyan, 6);
    b += plusSigns([176, 222, 268, 314, 360, 406, 452, 498, 544], 48, C.red, 18);
    for (let i = 0; i < 8; i += 1) b += txt(176 + i * 46, 190, '−', { fill: C.cyan, size: 19, weight: 800 });
    b += arrow(240, 70, 240, 160, C.slate, 2.2, 9) + arrow(470, 70, 470, 160, C.slate, 2.2, 9);
    b += arrow(92, 68, 92, 162, C.amber, 2, 8) + arrow(92, 162, 92, 68, C.amber, 2, 8);
    b += txt(82, 122, 'd = 3 cm', { fill: C.amber, size: 16, math: true, anchor: 'end' });
    b += txt(648, 122, 'E = 2000 N/C', { fill: C.cyan, size: 16, math: true, anchor: 'start' });
    return svg(760, 210, b, 'Parallel plates 3 cm apart with a uniform electric field of 2000 N/C');
  }

  function fig738() {
    let b = '';
    b += line(200, 58, 480, 58, C.red, 6) + line(200, 112, 480, 112, C.cyan, 6);
    b += arrow(246, 54, 246, 30, C.amber, 2, 7) + arrow(434, 54, 434, 30, C.amber, 2, 7) + line(246, 34, 434, 34, C.amber, 2);
    b += txt(340, 22, '4 m', { fill: C.amber, size: 17, math: true });
    b += path('M 200 58 V 265 H 430', C.wire, 2.6) + path('M 480 112 V 265 H 495', C.wire, 2.6);
    b += batteryV(462, 265, 1.15);
    b += path('M 444 265 H 430', C.wire, 2.6);
    b += txt(470, 305, '220 V', { fill: C.cyan, size: 18, math: true });
    return svg(620, 320, b, 'Two parallel plates 4 m apart connected to a 220 V battery');
  }

  function fig743() {
    let b = '';
    // Ball A (large)
    b += circle(150, 104, 46, 'rgba(56,189,248,0.26)', C.cyan, 2.6);
    [[132, 88], [168, 88], [150, 112], [126, 114], [174, 114]].forEach(([x, y]) => { b += txt(x, y, '+', { fill: C.red, size: 17, weight: 800 }); });
    b += line(150, 150, 150, 208, C.slate, 5) + line(122, 210, 178, 210, C.slate, 6);
    b += txt(150, 238, 'A', { fill: C.white, size: 20, weight: 800 });
    // Ball B (small)
    b += circle(320, 120, 30, 'rgba(56,189,248,0.26)', C.cyan, 2.6);
    [[310, 112], [330, 112], [320, 129], [309, 127]].forEach(([x, y]) => { b += txt(x, y, '+', { fill: C.red, size: 14, weight: 800 }); });
    b += line(320, 150, 320, 208, C.slate, 5) + line(294, 210, 346, 210, C.slate, 6);
    b += txt(320, 238, 'B', { fill: C.white, size: 20, weight: 800 });
    return svg(480, 255, b, 'Two conducting spheres carrying the same positive charge; sphere A is larger than sphere B');
  }

  function fig747() {
    let b = '';
    // A: cell / battery symbol
    b += line(30, 48, 110, 48, C.cyan, 2.6) + line(136, 48, 232, 48, C.cyan, 2.6);
    b += line(116, 26, 116, 70, C.cyan, 2.6) + line(130, 34, 130, 62, C.cyan, 5);
    b += txt(24, 39, 'A', { fill: C.indigo, size: 14, anchor: 'end' });
    // B: inductor coil
    b += line(300, 48, 372, 48, C.cyan, 2.6);
    let d = 'M 372 48';
    for (let i = 0; i < 4; i += 1) { const x = 372 + i * 16; d += ` C ${x + 8} ${48 - 38}, ${x + 16} ${48 - 38}, ${x + 16} ${48}`; }
    b += path(d, C.cyan, 2.6) + `<ellipse cx="380" cy="54" rx="5" ry="10" fill="none" stroke="${C.cyan}" stroke-width="2.2"/><ellipse cx="396" cy="54" rx="5" ry="10" fill="none" stroke="${C.cyan}" stroke-width="2.2"/><ellipse cx="412" cy="54" rx="5" ry="10" fill="none" stroke="${C.cyan}" stroke-width="2.2"/><ellipse cx="428" cy="54" rx="5" ry="10" fill="none" stroke="${C.cyan}" stroke-width="2.2"/>`;
    b += line(436, 48, 512, 48, C.cyan, 2.6);
    b += txt(300, 39, 'B', { fill: C.indigo, size: 14, anchor: 'end' });
    // C: capacitor (two equal parallel plates)
    b += line(30, 128, 104, 128, C.cyan, 2.6) + line(116, 128, 232, 128, C.cyan, 2.6);
    b += line(104, 100, 104, 156, C.cyan, 4) + line(116, 100, 116, 156, C.cyan, 4);
    b += txt(24, 119, 'C', { fill: C.indigo, size: 14, anchor: 'end' });
    // D: fuse/other symbol (wire with semicircular bump and terminal dots)
    b += line(300, 128, 380, 128, C.cyan, 2.6);
    b += path('M 380 128 C 388 98, 414 98, 422 128', C.cyan, 2.6);
    b += line(422, 128, 512, 128, C.cyan, 2.6);
    b += circle(380, 128, 4, C.cyan, 'none', 0) + circle(422, 128, 4, C.cyan, 'none', 0);
    b += txt(300, 119, 'D', { fill: C.indigo, size: 14, anchor: 'end' });
    return svg(540, 175, b, 'Four circuit symbols labeled A, B, C and D');
  }

  function miniCircuitA(x, y) {
    let b = '';
    // origin top-left; 240x170
    b += path(`M ${x} ${y + 60} H ${x + 50}`, C.wire, 2.2);
    b += path(`M ${x + 190} ${y + 60} H ${x + 240} V ${y + 150} H ${x + 190}`, C.wire, 2.2);
    b += path(`M ${x + 50} ${y + 150} H ${x} V ${y + 60}`, C.wire, 2.2);
    // top branch with resistor between x+85..x+155
    b += path(`M ${x + 50} ${y + 60} V ${y + 46} H ${x + 74}`, C.wire, 2.2) + resH(x + 74, x + 166, y + 46, C.wire, 7) + path(`M ${x + 166} ${y + 46} H ${x + 190} V ${y + 60}`, C.wire, 2.2);
    // bottom battery
    b += path(`M ${x + 50} ${y + 150} H ${x + 100}`, C.wire, 2.2) + batteryH(x + 120, y + 150, 0.85) + path(`M ${x + 140} ${y + 150} H ${x + 190}`, C.wire, 2.2);
    // voltmeter parallel to resistor (above)
    b += path(`M ${x + 60} ${y + 46} V ${y + 18} H ${x + 100}`, C.wire, 2.0) + meter(x + 120, y + 18, 'V', 13) + path(`M ${x + 140} ${y + 18} H ${x + 180} V ${y + 46}`, C.wire, 2.0);
    b += circle(x + 60, y + 46, 3, C.cyan, 'none', 0) + circle(x + 180, y + 46, 3, C.cyan, 'none', 0);
    // ammeter in series at left
    b += `<rect x="${x - 15}" y="${y + 88}" width="30" height="32" fill="#171F2E"/>` + meter(x, y + 105, 'A', 13);
    return b;
  }

  function miniCircuitB(x, y) {
    let b = '';
    // loop with resistor top, battery and voltmeter across battery
    b += path(`M ${x + 50} ${y + 40} H ${x + 70}`, C.wire, 2.2) + resH(x + 70, x + 170, y + 40, C.wire, 7) + path(`M ${x + 170} ${y + 40} H ${x + 190} V ${y + 75}`, C.wire, 2.2);
    b += path(`M ${x + 50} ${y + 40} V ${y + 75}`, C.wire, 2.2);
    b += path(`M ${x + 50} ${y + 115} V ${y + 150} H ${x + 190} V ${y + 115}`, C.wire, 2.2);
    b += batteryV(x + 120, y + 100, 0.85);
    // voltmeter branch parallel to battery
    b += path(`M ${x + 70} ${y + 95} V ${y + 140} H ${x + 95}`, C.wire, 2.0) + meter(x + 120, y + 140, 'V', 13) + path(`M ${x + 145} ${y + 140} H ${x + 170} V ${y + 95}`, C.wire, 2.0);
    b += circle(x + 70, y + 95, 3, C.cyan, 'none', 0) + circle(x + 170, y + 95, 3, C.cyan, 'none', 0);
    return b;
  }

  function miniCircuitC(x, y) {
    let b = '';
    b += path(`M ${x} ${y + 60} H ${x + 70}`, C.wire, 2.2) + resH(x + 70, x + 170, y + 60, C.wire, 7) + path(`M ${x + 170} ${y + 60} H ${x + 240} V ${y + 150} H ${x + 190}`, C.wire, 2.2);
    b += path(`M ${x + 50} ${y + 150} H ${x} V ${y + 60}`, C.wire, 2.2);
    b += path(`M ${x + 50} ${y + 150} H ${x + 110}`, C.wire, 2.2) + batteryH(x + 130, y + 150, 0.85) + path(`M ${x + 150} ${y + 150} H ${x + 190}`, C.wire, 2.2);
    b += `<rect x="${x - 15}" y="${y + 88}" width="30" height="32" fill="#171F2E"/>` + meter(x, y + 105, 'A', 13);
    // voltmeter wrongly in series on right
    b += `<rect x="${x + 224}" y="${y + 88}" width="32" height="32" fill="#171F2E"/>` + meter(x + 240, y + 105, 'V', 13);
    return b;
  }

  function miniCircuitD(x, y) {
    let b = '';
    b += path(`M ${x} ${y + 60} H ${x + 70}`, C.wire, 2.2) + resH(x + 70, x + 170, y + 60, C.wire, 7) + path(`M ${x + 170} ${y + 60} H ${x + 240} V ${y + 150} H ${x + 190}`, C.wire, 2.2);
    b += path(`M ${x + 50} ${y + 150} H ${x} V ${y + 60}`, C.wire, 2.2);
    b += path(`M ${x + 50} ${y + 150} H ${x + 110}`, C.wire, 2.2) + batteryH(x + 130, y + 150, 0.85) + path(`M ${x + 150} ${y + 150} H ${x + 190}`, C.wire, 2.2);
    b += `<rect x="${x - 15}" y="${y + 88}" width="30" height="32" fill="#171F2E"/>` + meter(x, y + 105, 'A', 13);
    return b;
  }

  function fig774() {
    let b = '';
    b += miniCircuitA(55, 45) + txt(40, 40, 'A', { fill: C.indigo, size: 16, weight: 800 });
    b += miniCircuitB(360, 45) + txt(345, 40, 'B', { fill: C.indigo, size: 16, weight: 800 });
    b += miniCircuitC(55, 250) + txt(40, 245, 'C', { fill: C.indigo, size: 16, weight: 800 });
    b += miniCircuitD(360, 250) + txt(345, 245, 'D', { fill: C.indigo, size: 16, weight: 800 });
    return svg(660, 440, b, 'Four circuits labeled A to D, showing different placements of ammeter and voltmeter');
  }

  function fig782() {
    let b = '';
    b += line(20, 40, 120, 40, C.wire, 2.8) + resH(120, 280, 40, C.wire, 10) + line(280, 40, 380, 40, C.wire, 2.8);
    return svg(400, 80, b, 'Circuit symbol for a fixed resistor');
  }

  function fig785() {
    let b = '';
    b += path('M 70 120 V 210 H 430 V 120 H 310', C.wire, 2.6);
    b += path('M 70 120 H 85', C.wire, 2.6) + batteryV(70, 145, 1) + path('M 70 170 V 120 H 90', C.wire, 2.6);
    b += resH(90, 220, 120, C.wire, 10) + resH(240, 370, 120, C.wire, 10);
    b += txt(155, 94, 'A', { fill: C.cyan, size: 20, weight: 750 }) + txt(305, 94, 'B', { fill: C.cyan, size: 20, weight: 750 });
    // C resistor on bottom wire between x=200..310
    b += `<rect x="200" y="202" width="110" height="16" fill="#171F2E"/>` + resH(200, 310, 210, C.wire, 10) + txt(255, 192, 'C', { fill: C.cyan, size: 20, weight: 750 });
    return svg(500, 245, b, 'Circuit with resistors A, B and C connected one after another in a single loop');
  }

  function fig786() {
    let b = '';
    b += path('M 110 260 V 80 H 150', C.wire, 2.6);
    b += `<rect x="170" y="60" width="64" height="40" fill="#171F2E"/>` + lamp(170, 80, 0, C.wire);
    // lamp at top center
    b += `<rect x="148" y="58" width="44" height="44" fill="#171F2E"/>` + lamp(170, 80, 16, C.wire);
    b += path('M 190 80 H 330 V 105', C.wire, 2.6);
    b += resV(110, 120, 200, C.wire, 9) + `<rect x="94" y="146" width="32" height="24" fill="#171F2E"/>` + txt(128, 165, '1Ω', { fill: C.white, size: 16, math: true, anchor: 'start' });
    b += resV(330, 105, 155, C.wire, 9) + `<rect x="344" y="118" width="40" height="24" fill="#171F2E"/>` + txt(382, 136, '1Ω', { fill: C.white, size: 16, math: true, anchor: 'start' });
    b += resV(330, 170, 220, C.wire, 9) + `<rect x="344" y="182" width="40" height="24" fill="#171F2E"/>` + txt(382, 200, '1Ω', { fill: C.white, size: 16, math: true, anchor: 'start' });
    b += path('M 330 220 V 260 H 190', C.wire, 2.6) + batteryH(170, 260, 0.9) + path('M 150 260 H 110', C.wire, 2.6);
    return svg(470, 300, b, 'Lamp in series with three 1 ohm resistors');
  }

  function fig788() {
    let b = '';
    b += path('M 80 80 H 115', C.wire, 2.6) + resH(115, 190, 80, C.wire, 9) + path('M 190 80 H 245', C.wire, 2.6) + resH(245, 320, 80, C.wire, 9) + path('M 320 80 H 375', C.wire, 2.6) + resH(375, 450, 80, C.wire, 9) + path('M 450 80 H 490 V 200 H 435', C.wire, 2.6);
    b += path('M 80 80 V 200 H 130', C.wire, 2.6) + batteryH(160, 200, 1) + path('M 180 200 H 435', C.wire, 2.6);
    b += txt(152, 55, '3 Ω', { fill: C.cyan, size: 19, math: true }) + txt(282, 55, '6 Ω', { fill: C.cyan, size: 19, math: true }) + txt(412, 55, '9 Ω', { fill: C.cyan, size: 19, math: true });
    return svg(560, 235, b, 'Three resistors of 3 ohms, 6 ohms and 9 ohms connected in series with a battery');
  }

  function fig791() {
    let b = '';
    b += path('M 70 80 H 105', C.wire, 2.6) + resH(105, 185, 80, C.wire, 9) + path('M 185 80 H 235', C.wire, 2.6) + resH(235, 315, 80, C.wire, 9) + path('M 315 80 H 365', C.wire, 2.6) + resH(365, 445, 80, C.wire, 9) + path('M 445 80 H 500 V 190 H 430', C.wire, 2.6);
    b += path('M 70 80 V 190 H 150', C.wire, 2.6) + batteryH(200, 190, 1.05) + path('M 220 190 H 430', C.wire, 2.6);
    b += txt(145, 55, '2Ω', { fill: C.cyan, size: 18, math: true }) + txt(275, 55, '3Ω', { fill: C.cyan, size: 18, math: true }) + txt(405, 55, '3Ω', { fill: C.cyan, size: 18, math: true });
    b += arrow(86, 150, 86, 106, C.amber, 2.4, 9) + txt(100, 143, 'I = 2 A', { fill: C.amber, size: 17, math: true, anchor: 'start' });
    return svg(570, 235, b, 'Series circuit with a 2 ohm, 3 ohm and 3 ohm resistor and a current of 2 A');
  }

  function fig793() {
    let b = '';
    b += path('M 115 70 V 92', C.wire, 2.6);
    b += path('M 115 122 V 210 H 145', C.wire, 2.6) + resH(145, 245, 210, C.wire, 10) + path('M 245 210 H 300', C.wire, 2.6) + resH(300, 400, 210, C.wire, 10) + path('M 400 210 H 450 V 70 H 335', C.wire, 2.6);
    b += batteryH(275, 70, 1.1) + path('M 255 70 H 115', C.wire, 2.6);
    b += txt(275, 42, 'V = 15 V', { fill: C.cyan, size: 18, math: true });
    b += arrow(188, 70, 145, 70, C.amber, 2.4, 9) + txt(172, 58, 'I', { fill: C.amber, size: 17, math: true });
    b += txt(195, 240, '2Ω', { fill: C.white, size: 18, math: true }) + txt(350, 240, '1Ω', { fill: C.white, size: 18, math: true });
    return svg(540, 260, b, 'Circuit with a 15 V battery and 2 ohm and 1 ohm resistors in series');
  }

  function fig794() {
    let b = '';
    b += path('M 105 100 V 165', C.wire, 2.6) + batteryV(105, 185, 1.05) + path('M 105 205 V 270 H 135', C.wire, 2.6);
    b += path('M 105 100 H 135', C.wire, 2.6) + resH(135, 220, 100, C.wire, 9) + path('M 220 100 H 260', C.wire, 2.6) + resH(260, 345, 100, C.wire, 9) + path('M 345 100 H 385', C.wire, 2.6) + resH(385, 470, 100, C.wire, 9) + path('M 470 100 H 500 V 270 H 440', C.wire, 2.6);
    b += path('M 135 270 H 175', C.wire, 2.6) + `<rect x="203" y="252" width="40" height="36" fill="#171F2E"/>` + meter(223, 270, 'A', 15) + path('M 241 270 H 440', C.wire, 2.6);
    b += txt(145, 54, 'V = 20 V', { fill: C.cyan, size: 18, math: true, anchor: 'start' }) + txt(177, 78, '2Ω', { fill: C.white, size: 17, math: true }) + txt(300, 78, '5Ω', { fill: C.white, size: 17, math: true }) + txt(427, 78, '3Ω', { fill: C.white, size: 17, math: true });
    return svg(580, 310, b, 'Series circuit with a 20 V source, 2 ohm, 5 ohm and 3 ohm resistors and an ammeter');
  }

  function fig795() {
    let b = '';
    // battery left vertical, folded loop
    b += path('M 90 102 V 78 H 130', C.wire, 2.6) + path('M 90 138 V 255 H 160', C.wire, 2.6);
    b += batteryV(90, 120, 1.1) + txt(60, 127, '15 V', { fill: C.cyan, size: 19, math: true, anchor: 'end' });
    // R1 top
    b += path('M 160 78 H 300', C.wire, 2.6) + resH(300, 390, 78, C.wire, 9) + path('M 390 78 H 455 V 130', C.wire, 2.6);
    b += txt(345, 52, 'R', { fill: C.cyan, size: 18, math: true });
    // R2: from right x455 y130 leftwards
    b += resH(300, 455, 130, C.wire, 9) + path('M 300 130 V 182', C.wire, 2.6) + txt(378, 108, 'R', { fill: C.cyan, size: 18, math: true });
    // R3: from x300 y182 rightwards to 455
    b += resH(300, 455, 182, C.wire, 9) + path('M 455 182 V 234', C.wire, 2.6) + txt(378, 160, 'R', { fill: C.cyan, size: 18, math: true });
    // R4 bottom: from x455 y234 leftwards to 300, then to 160 bottom wire
    b += resH(300, 455, 234, C.wire, 9) + path('M 300 234 H 160 V 255', C.wire, 2.6) + txt(378, 212, 'R', { fill: C.cyan, size: 18, math: true });
    return svg(540, 300, b, 'Circuit with four identical resistors R connected in series with a 15 V battery');
  }

  function fig796() {
    let b = '';
    b += path('M 90 60 V 84 H 120', C.wire, 2.6) + path('M 90 128 V 245 H 420 V 60 H 120', C.wire, 2.6);
    // battery at left vertical center (x=90), replace gap
    b += `<rect x="70" y="83" width="40" height="46" fill="#171F2E"/>` + batteryV(90, 106, 1.05);
    b += path('M 210 60 V 128', C.wire, 2.6) + resV(210, 128, 200, C.wire, 9) + path('M 210 200 V 245', C.wire, 2.6);
    b += path('M 330 60 V 128', C.wire, 2.6) + resV(330, 128, 200, C.wire, 9) + path('M 330 200 V 245', C.wire, 2.6);
    b += circle(210, 60, 4, C.cyan, 'none', 0) + circle(330, 60, 4, C.cyan, 'none', 0) + circle(210, 245, 4, C.cyan, 'none', 0) + circle(330, 245, 4, C.cyan, 'none', 0);
    b += txt(244, 172, 'R₁', { fill: C.cyan, size: 19, math: true, anchor: 'start' }) + txt(364, 172, 'R₂', { fill: C.cyan, size: 19, math: true, anchor: 'start' });
    return svg(500, 290, b, 'Two different resistors R1 and R2 connected in parallel across a battery');
  }

  function fig797() {
    let b = '';
    b += path('M 45 120 H 80 M 380 120 H 415', C.wire, 2.6);
    b += path('M 80 120 V 65 H 130', C.wire, 2.6) + resH(130, 250, 65, C.wire, 9) + path('M 250 65 H 380 V 120', C.wire, 2.6);
    b += path('M 80 120 V 180 H 130', C.wire, 2.6) + resH(130, 250, 180, C.wire, 9) + path('M 250 180 H 380 V 120', C.wire, 2.6);
    b += circle(80, 120, 4, C.cyan, 'none', 0) + circle(380, 120, 4, C.cyan, 'none', 0);
    b += txt(190, 42, '3 Ω', { fill: C.cyan, size: 19, math: true }) + txt(190, 212, '6 Ω', { fill: C.cyan, size: 19, math: true });
    return svg(460, 235, b, 'A 3 ohm resistor and a 6 ohm resistor connected in parallel');
  }

  function fig7101() {
    let b = '';
    const top = 55, bot = 240;
    b += line(70, top, 70, bot, C.wire, 2.6);
    b += path(`M 70 ${top + 32} H 105`, C.wire, 2.6) + batteryV(70, top + 55, 0.9) + path(`M 70 ${top + 78} V ${bot}`, C.wire, 2.6);
    b += `<rect x="52" y="${top + 38}" width="36" height="36" fill="#171F2E"/>` + batteryV(70, top + 55, 0.95);
    b += line(70, top, 540, top, C.wire, 2.6) + line(70, bot, 540, bot, C.wire, 2.6);
    // Lamp 1 branch at x=190
    b += line(190, top, 190, 128, C.wire, 2.4) + lamp(190, 148, 15) + line(190, 168, 190, bot, C.wire, 2.4);
    b += txt(165, 155, '1', { fill: C.slate, size: 15 });
    // Lamp 2 branch at x=300
    b += line(300, top, 300, 128, C.wire, 2.4) + lamp(300, 148, 15) + line(300, 168, 300, bot, C.wire, 2.4);
    b += txt(275, 155, '2', { fill: C.slate, size: 15 });
    // Right loop with lamps 6 top, 5 right upper, 4 right lower, 3 bottom
    b += `<rect x="405" y="${top - 14}" width="34" height="28" fill="#171F2E"/>` + lamp(420, top, 15) + txt(450, top + 5, '6', { fill: C.slate, size: 15, anchor: 'start' });
    b += line(540, top, 540, 130, C.wire, 2.4) + `<rect x="522" y="116" width="36" height="32" fill="#171F2E"/>` + lamp(540, 132, 15) + txt(558, 137, '5', { fill: C.slate, size: 15, anchor: 'start' });
    b += line(540, 148, 540, 166, C.wire, 2.4) + lamp(540, 182, 15) + txt(558, 187, '4', { fill: C.slate, size: 15, anchor: 'start' });
    b += line(540, 198, 540, bot, C.wire, 2.4);
    b += `<rect x="403" y="${bot - 14}" width="34" height="28" fill="#171F2E"/>` + lamp(420, bot, 15) + txt(450, bot + 5, '3', { fill: C.slate, size: 15, anchor: 'start' });
    [190, 300, 405, 540].forEach((x) => { b += circle(x, top, 3.5, C.cyan, 'none', 0) + circle(x, bot, 3.5, C.cyan, 'none', 0); });
    return svg(610, 285, b, 'Six lamps connected in parallel branches across a battery; lamp 1 at far left, then lamp 2, and lamps 3 to 6 in the right-hand loop');
  }

  function fig7102() {
    let b = '';
    const L = 110, R = 440, T = 40, B = 290, M = 165;
    b += line(L, T, R, T, C.wire, 2.6) + line(L, T, L, B, C.wire, 2.6) + line(R, T, R, B, C.wire, 2.6);
    b += line(L, M, R, M, C.wire, 2.6);
    // top battery at x=275
    b += `<rect x="245" y="${T - 18}" width="60" height="36" fill="#171B2A"/>` + batteryV(275, T, 0.95);
    // lamp 2 at middle wire center x=275
    b += `<rect x="247" y="${M - 22}" width="56" height="44" fill="#171B2A"/>` + lamp(275, M, 18, C.cyan);
    // bottom lamp 3 and wire right side down; actually bottom is closed through right wire
    b += line(R, B, 292, B, C.wire, 2.6) + `<rect x="247" y="${B - 22}" width="56" height="44" fill="#171B2A"/>` + lamp(275, B, 18, C.cyan) + line(258, B, L, B, C.wire, 2.6);
    // cut marks x
    b += txt(356, T - 10, '×', { fill: C.red, size: 24, weight: 800 }) + txt(356, T + 8, '1', { fill: C.white, size: 17, weight: 750 });
    b += txt(165, M - 10, '×', { fill: C.red, size: 24, weight: 800 }) + txt(165, M + 8, '2', { fill: C.white, size: 17, weight: 750 });
    b += txt(190, B - 10, '×', { fill: C.red, size: 24, weight: 800 }) + txt(190, B + 8, '3', { fill: C.white, size: 17, weight: 750 });
    b += txt(L - 22, 245, '×', { fill: C.red, size: 24, weight: 800 }) + txt(L - 26, 268, '4', { fill: C.white, size: 17, weight: 750 });
    return svg(540, 345, b, 'Circuit with two lamps and a battery, with four marked points where the circuit could be cut');
  }

  function fig815() {
    let b = '';
    b += line(95, 28, 95, 210, C.wire, 2.6) + line(345, 28, 345, 210, C.wire, 2.6);
    b += circle(95, 28, 4, C.wire, 'none', 0) + circle(345, 28, 4, C.wire, 'none', 0);
    b += line(95, 112, 150, 112, C.wire, 2.6) + resH(150, 290, 112, C.wire, 9) + line(290, 112, 345, 112, C.wire, 2.6);
    b += circle(95, 112, 4, C.cyan, 'none', 0) + circle(345, 112, 4, C.cyan, 'none', 0);
    b += line(95, 210, 195, 210, C.wire, 2.6) + `<rect x="200" y="191" width="40" height="38" fill="#171F2E"/>` + meter(220, 210, 'G', 16) + line(245, 210, 345, 210, C.wire, 2.6);
    return svg(440, 240, b, 'A resistor and a galvanometer connected in parallel between two terminals');
  }

  function fig816() {
    let b = '';
    // helper for four mini circuits
    const mkA = (x, y) => path(`M ${x + 40} ${y + 30} H ${x + 65}`, C.wire, 2.2) + resH(x + 65, x + 145, y + 30, C.wire, 7) + path(`M ${x + 145} ${y + 30} H ${x + 170} V ${y + 60}`, C.wire, 2.2) + meter(x + 170, y + 77, 'A', 13) + path(`M ${x + 170} ${y + 95} V ${y + 135} H ${x + 150}`, C.wire, 2.2) + batteryH(x + 125, y + 135, 0.85) + path(`M ${x + 105} ${y + 135} H ${x + 40} V ${y + 95}`, C.wire, 2.2) + meter(x + 40, y + 77, 'V', 13) + path(`M ${x + 40} ${y + 60} V ${y + 30}`, C.wire, 2.2) + path(`M ${x + 40} ${y + 60} V ${y + 30}`, C.wire, 2.2);
    const mkB = (x, y) => path(`M ${x + 40} ${y + 30} H ${x + 65}`, C.wire, 2.2) + resH(x + 65, x + 145, y + 30, C.wire, 7) + path(`M ${x + 145} ${y + 30} H ${x + 170} V ${y + 60}`, C.wire, 2.2) + meter(x + 170, y + 77, 'V', 13) + path(`M ${x + 170} ${y + 95} V ${y + 135} H ${x + 150}`, C.wire, 2.2) + batteryH(x + 125, y + 135, 0.85) + path(`M ${x + 105} ${y + 135} H ${x + 40} V ${y + 95}`, C.wire, 2.2) + meter(x + 40, y + 77, 'A', 13) + path(`M ${x + 40} ${y + 60} V ${y + 30}`, C.wire, 2.2);
    const mkC = (x, y) => {
      let o = path(`M ${x + 40} ${y + 135} H ${x + 70}`, C.wire, 2.2) + batteryH(x + 90, y + 135, 0.85) + path(`M ${x + 110} ${y + 135} H ${x + 190} V ${y + 80}`, C.wire, 2.2) + meter(x + 190, y + 63, 'A', 13) + path(`M ${x + 190} ${y + 45} V ${y + 35} H ${x + 155}`, C.wire, 2.2) + resH(x + 75, x + 155, y + 35, C.wire, 7) + path(`M ${x + 75} ${y + 35} H ${x + 40} V ${y + 45}`, C.wire, 2.2);
      o += path(`M ${x + 55} ${y + 35} V ${y + 5} H ${x + 95}`, C.wire, 2.0) + meter(x + 115, y + 5, 'V', 12) + path(`M ${x + 135} ${y + 5} H ${x + 175} V ${y + 35}`, C.wire, 2.0);
      o += circle(x + 55, y + 35, 3, C.cyan, 'none', 0) + circle(x + 175, y + 35, 3, C.cyan, 'none', 0);
      o += path(`M ${x + 40} ${y + 135} V ${y + 35}`, C.wire, 2.2);
      return o;
    };
    const mkD = (x, y) => {
      let o = path(`M ${x + 40} ${y + 135} H ${x + 70}`, C.wire, 2.2) + batteryH(x + 90, y + 135, 0.85) + path(`M ${x + 110} ${y + 135} H ${x + 190} V ${y + 80}`, C.wire, 2.2) + meter(x + 190, y + 63, 'V', 13) + path(`M ${x + 190} ${y + 45} V ${y + 35} H ${x + 155}`, C.wire, 2.2) + resH(x + 75, x + 155, y + 35, C.wire, 7) + path(`M ${x + 75} ${y + 35} H ${x + 40} V ${y + 45}`, C.wire, 2.2);
      o += path(`M ${x + 55} ${y + 35} V ${y + 5} H ${x + 95}`, C.wire, 2.0) + meter(x + 115, y + 5, 'A', 12) + path(`M ${x + 135} ${y + 5} H ${x + 175} V ${y + 35}`, C.wire, 2.0);
      o += circle(x + 55, y + 35, 3, C.cyan, 'none', 0) + circle(x + 175, y + 35, 3, C.cyan, 'none', 0);
      o += path(`M ${x + 40} ${y + 135} V ${y + 35}`, C.wire, 2.2);
      return o;
    };
    b += mkA(65, 55) + txt(45, 45, 'A', { fill: C.indigo, size: 16, weight: 800 });
    b += mkB(420, 55) + txt(400, 45, 'B', { fill: C.indigo, size: 16, weight: 800 });
    b += mkC(65, 255) + txt(45, 245, 'C', { fill: C.indigo, size: 16, weight: 800 });
    b += mkD(420, 255) + txt(400, 245, 'D', { fill: C.indigo, size: 16, weight: 800 });
    return svg(720, 440, b, 'Four circuits labeled A to D showing different ammeter and voltmeter connections');
  }

  function img(src, alt) {
    return `<img src="${src}" alt="${escAttr(alt)}" loading="lazy">`;
  }

  const F = {
    /* Lesson diagrams */
    'field-lines': figFieldLines,
    'field-pairs': figFieldPairs,
    'uniform-field': figUniformField,
    capacitor: figCapacitor,
    'circuit-meters': figCircuitMeters,
    'ohmic-graph': figOhmicGraph,
    'series-parallel': figSeriesParallel,
    'bar-magnet': figBarMagnet,
    'right-hand-wire': figRightHandWire,
    motor: () => figMotor(false),
    generator: () => figMotor(true),
    transformer: figTransformer,
    'ac-wave': figAcWave,
    lenz: figLenz,

    /* SAAT figures */
    'saat-7.21': fig721,
    'saat-7.25': fig725,
    'saat-7.27': () => img('assets/figures/saat/7.27.png', 'Electric field lines around three charges q1, q2 and q3'),
    'saat-7.37': fig737,
    'saat-7.38': fig738,
    'saat-7.43': fig743,
    'saat-7.47': fig747,
    'saat-7.74': fig774,
    'saat-7.82': fig782,
    'saat-7.85': fig785,
    'saat-7.86': fig786,
    'saat-7.88': fig788,
    'saat-7.91': fig791,
    'saat-7.93': fig793,
    'saat-7.94': fig794,
    'saat-7.95': fig795,
    'saat-7.96': fig796,
    'saat-7.97': fig797,
    'saat-7.101': fig7101,
    'saat-7.102': fig7102,
    'saat-8.13': () => img('assets/figures/saat/8.13.png', 'Diagram of an electric generator with slip rings, brushes, magnets and an external lamp circuit'),
    'saat-8.15': fig815,
    'saat-8.16': fig816,
    'saat-8.18': () => img('assets/figures/saat/8.18.png', 'A wire connected to an ammeter placed between the poles of a magnet')
  };

  // Add compilation image-backed figures. Each cropped from the compilation PDF.
  const compFigures = [4, 6, 13, 14, 15, 19, 23, 30, 49, 54, 61, 63, 66, 67, 68, 70, 71, 78, 83, 89, 91, 92, 94, 102, 104];
  compFigures.forEach((n) => {
    const nn = String(n).padStart(2, '0');
    F[`comp-${n}`] = () => img(`assets/figures/comp/q${nn}.png`, `Figure for compilation question ${n}`);
  });

  function get(key) {
    if (!key) return '';
    const fn = F[key];
    return typeof fn === 'function' ? fn() : '';
  }

  PP.figures = { get, has: (key) => Boolean(F[key]), keys: Object.keys(F) };
})();
