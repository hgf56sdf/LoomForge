/* PDF downloads — every report is generated in the browser with the bundled jsPDF
   library and embedded subset fonts, then saved as a real .pdf file.
   Public API (used by app.js / mistakes.js / exam.js) is unchanged:
       CS.Export.questions({ solved, part })
       CS.Export.mistakesReport()
       CS.Export.examReport(resultId)
*/
(function () {
  'use strict';

  const DATA = window.CS.DATA;
  const U = window.CS.UI;

  /* A4 geometry in millimetres */
  const PAGE_W = 210;
  const PAGE_H = 297;
  const ML = 15;
  const MR = 15;
  const CW = PAGE_W - ML - MR;   // 180 mm
  const TOP = 21;                // content start below the running header
  const BOTTOM = 279;            // content stop above the running footer

  const COLOR = {
    ink: [19, 33, 31],
    body: [45, 64, 60],
    muted: [99, 115, 111],
    accent: [15, 118, 110],
    accentDark: [10, 91, 85],
    accentSoft: [226, 243, 239],
    accentBorder: [178, 214, 208],
    line: [219, 227, 219],
    soft: [247, 248, 243],
    softBorder: [228, 234, 227],
    white: [255, 255, 255],
    hero: [16, 43, 39],
    heroAccent: [255, 210, 122],
    heroMuted: [196, 220, 214],
    heroChip: [158, 207, 198],
    good: [27, 131, 88],
    goodBg: [231, 245, 236],
    goodBorder: [176, 221, 195],
    bad: [190, 70, 56],
    badBg: [253, 236, 233],
    badBorder: [240, 191, 184],
    warn: [172, 111, 23],
    warnBg: [255, 244, 223],
    warnBorder: [239, 211, 162],
    info: [52, 102, 194],
    infoBg: [234, 241, 252],
    infoBorder: [197, 215, 245],
    gold: [190, 126, 27],
    goldBg: [251, 240, 217],
    goldBorder: [238, 211, 160]
  };

  const PART_COLORS = {
    4: { fg: [183, 98, 31], soft: [251, 238, 226], border: [236, 200, 170] },
    5: { fg: [13, 125, 112], soft: [226, 244, 241], border: [174, 220, 212] },
    6: { fg: [53, 97, 194], soft: [233, 239, 252], border: [191, 208, 242] }
  };

  const PALETTE = {
    amber: { bg: COLOR.warnBg, fg: COLOR.warn, border: COLOR.warnBorder },
    green: { bg: COLOR.goodBg, fg: COLOR.good, border: COLOR.goodBorder },
    red: { bg: COLOR.badBg, fg: COLOR.bad, border: COLOR.badBorder },
    blue: { bg: COLOR.infoBg, fg: COLOR.info, border: COLOR.infoBorder },
    soft: { bg: COLOR.soft, fg: COLOR.muted, border: COLOR.softBorder }
  };

  const STATUS = {
    correct: { text: 'Correct', bg: COLOR.goodBg, fg: COLOR.good, border: COLOR.goodBorder },
    incorrect: { text: 'Incorrect', bg: COLOR.badBg, fg: COLOR.bad, border: COLOR.badBorder },
    unanswered: { text: 'Unanswered', bg: COLOR.warnBg, fg: COLOR.warn, border: COLOR.warnBorder },
    reviewed: { text: 'Understood', bg: COLOR.goodBg, fg: COLOR.good, border: COLOR.goodBorder },
    pending: { text: 'Needs review', bg: COLOR.warnBg, fg: COLOR.warn, border: COLOR.warnBorder }
  };

  function ptMm(pt) { return pt * 25.4 / 72; }
  function esc(value) { return U.escapeHtml(value == null ? '' : String(value)); }
  function sKey(st) { return (st.bold ? 'b' : 'n') + (st.underline ? 'u' : '-') + (st.script || '-'); }

  /* ======================================================================
     PdfBuilder — a small layout engine on top of jsPDF:
     rich text (bold / underline / sub / sup), wrapping, cards, callouts,
     figures, tables and automatic page breaks.
     ====================================================================== */
  function PdfBuilder(meta) {
    const ns = window.jspdf;
    if (!ns || !ns.jsPDF) {
      throw new Error('PDF library is not loaded. Include js/vendor/jspdf.umd.min.js before js/export.js.');
    }
    const fonts = window.CS.PDF_FONTS;
    if (!fonts || !fonts.regular || !fonts.bold) {
      throw new Error('Embedded PDF fonts are missing. Include js/vendor/pdf-fonts.js before js/export.js.');
    }
    const doc = new ns.jsPDF({ unit: 'mm', format: 'a4', compress: true });
    doc.addFileToVFS('DejaVuSans.ttf', fonts.regular);
    doc.addFont('DejaVuSans.ttf', 'DejaVu', 'normal');
    doc.addFileToVFS('DejaVuSans-Bold.ttf', fonts.bold);
    doc.addFont('DejaVuSans-Bold.ttf', 'DejaVu', 'bold');
    doc.setProperties({
      title: meta.title || 'Chemistry SAAT Preparation',
      subject: meta.subject || meta.subtitle || '',
      author: 'Chemistry SAAT Preparation',
      creator: 'Chemistry SAAT Preparation'
    });
    this.doc = doc;
    this.meta = meta || {};
    this.y = TOP;
  }

  PdfBuilder.prototype.newPage = function () {
    this.doc.addPage();
    this.y = TOP;
  };

  PdfBuilder.prototype.ensure = function (height) {
    if (this.y + height > BOTTOM + 0.05) this.newPage();
  };

  /* ---------- Rich-text parsing (HTML → styled word units) ---------- */
  PdfBuilder.prototype.parseUnits = function (html, baseBold) {
    const container = document.createElement('div');
    container.innerHTML = html == null ? '' : String(html);
    const units = [];
    let pendingSpace = false;
    let lineStart = true;

    function addText(raw, style) {
      const text = String(raw).replace(/\u00a0/g, ' ').replace(/\s+/g, ' ');
      if (!text) return;
      const parts = text.split(' ');
      for (let i = 0; i < parts.length; i++) {
        if (i > 0) pendingSpace = true;
        const part = parts[i];
        if (!part) continue;
        if (pendingSpace && !lineStart) {
          units.push({ type: 'word', spaceBefore: true, segments: [{ text: part, style: style }] });
        } else if (!pendingSpace && !lineStart) {
          const last = units[units.length - 1];
          if (last && last.type === 'word') last.segments.push({ text: part, style: style });
          else units.push({ type: 'word', spaceBefore: false, segments: [{ text: part, style: style }] });
        } else {
          units.push({ type: 'word', spaceBefore: false, segments: [{ text: part, style: style }] });
        }
        pendingSpace = false;
        lineStart = false;
      }
    }

    function walk(node, style) {
      if (node.nodeType === 3) { addText(node.nodeValue, style); return; }
      if (node.nodeType !== 1) return;
      const tag = node.tagName.toLowerCase();
      if (tag === 'br') {
        units.push({ type: 'br' });
        pendingSpace = false;
        lineStart = true;
        return;
      }
      if (tag === 'script' || tag === 'style') return;
      const st = { bold: style.bold, underline: style.underline, script: style.script };
      if (tag === 'strong' || tag === 'b') st.bold = true;
      if (tag === 'u' || tag === 'ins') st.underline = true;
      if (tag === 'sub') st.script = 'sub';
      if (tag === 'sup') st.script = 'sup';
      Array.prototype.forEach.call(node.childNodes, function (child) { walk(child, st); });
    }

    const baseStyle = { bold: !!baseBold, underline: false, script: null };
    Array.prototype.forEach.call(container.childNodes, function (child) { walk(child, baseStyle); });
    return units;
  };

  /* ---------- Measurement ---------- */
  PdfBuilder.prototype.measureSegment = function (text, style, fontSize, baseBold) {
    const doc = this.doc;
    const bold = baseBold || style.bold;
    const size = fontSize * (style.script ? 0.68 : 1);
    doc.setFont('DejaVu', bold ? 'bold' : 'normal');
    doc.setFontSize(size);
    return doc.getTextWidth(text);
  };

  PdfBuilder.prototype.measureUnit = function (unit, fontSize, baseBold) {
    let w = 0;
    for (let i = 0; i < unit.segments.length; i++) {
      const seg = unit.segments[i];
      w += this.measureSegment(seg.text, seg.style, fontSize, baseBold);
    }
    return w;
  };

  PdfBuilder.prototype.measureSpace = function (fontSize, baseBold) {
    const doc = this.doc;
    doc.setFont('DejaVu', baseBold ? 'bold' : 'normal');
    doc.setFontSize(fontSize);
    return doc.getTextWidth(' ');
  };

  PdfBuilder.prototype.measurePrefix = function (prefix, fontSize) {
    const doc = this.doc;
    doc.setFont('DejaVu', 'bold');
    doc.setFontSize(fontSize * 0.95);
    return doc.getTextWidth(String(prefix));
  };

  /* ---------- Line layout ---------- */
  PdfBuilder.prototype.splitWideUnit = function (unit, fontSize, maxWidth, baseBold) {
    const chars = [];
    unit.segments.forEach(function (seg) {
      Array.from(seg.text).forEach(function (ch) { chars.push({ ch: ch, style: seg.style }); });
    });
    const out = [];
    let current = null;
    let currentW = 0;
    for (let i = 0; i < chars.length; i++) {
      const item = chars[i];
      const cw = this.measureSegment(item.ch, item.style, fontSize, baseBold);
      if (current && currentW + cw > maxWidth + 0.001) {
        out.push(current);
        current = null;
        currentW = 0;
      }
      if (!current) current = { type: 'word', spaceBefore: false, segments: [] };
      const last = current.segments[current.segments.length - 1];
      if (last && sKey(last.style) === sKey(item.style)) last.text += item.ch;
      else current.segments.push({ text: item.ch, style: item.style });
      currentW += cw;
    }
    if (current) out.push(current);
    return out;
  };

  PdfBuilder.prototype.layoutRich = function (html, opts) {
    const units = this.parseUnits(html, !!opts.bold);
    const maxW = Math.max(8, Number(opts.width));
    const size = opts.fontSize;
    const baseBold = !!opts.bold;
    const lines = [];
    let line = [];
    let lineW = 0;

    function pushLine() {
      lines.push({ pieces: line, width: lineW });
      line = [];
      lineW = 0;
    }

    for (let i = 0; i < units.length; i++) {
      const u = units[i];
      if (u.type === 'br') { pushLine(); continue; }
      const uw = this.measureUnit(u, size, baseBold);
      if (line.length === 0) {
        if (uw > maxW + 0.01) {
          const parts = this.splitWideUnit(u, size, maxW, baseBold);
          parts.forEach((p) => {
            const pw = this.measureUnit(p, size, baseBold);
            if (line.length > 0) pushLine();
            line.push({ unit: p, spaceBefore: false, x: 0, width: pw });
            lineW = pw;
          });
        } else {
          line.push({ unit: u, spaceBefore: false, x: 0, width: uw });
          lineW = uw;
        }
      } else {
        const sw = u.spaceBefore ? this.measureSpace(size, baseBold) : 0;
        const total = sw + uw;
        if (lineW + total > maxW + 0.01) {
          pushLine();
          if (uw > maxW + 0.01) {
            const parts = this.splitWideUnit(u, size, maxW, baseBold);
            parts.forEach((p) => {
              const pw = this.measureUnit(p, size, baseBold);
              if (line.length > 0) pushLine();
              line.push({ unit: p, spaceBefore: false, x: 0, width: pw });
              lineW = pw;
            });
          } else {
            line.push({ unit: u, spaceBefore: false, x: 0, width: uw });
            lineW = uw;
          }
        } else {
          line.push({ unit: u, spaceBefore: !!u.spaceBefore, x: lineW, width: total });
          lineW += total;
        }
      }
    }
    if (line.length > 0 || lines.length === 0) pushLine();
    return lines;
  };

  /* ---------- Drawing ---------- */
  PdfBuilder.prototype.drawLinePieces = function (line, x, baseline, opts) {
    const doc = this.doc;
    const size = opts.fontSize;
    const baseBold = !!opts.bold;
    const baseMm = ptMm(size);
    const color = opts.color || COLOR.ink;
    const prefixW = opts.prefixWidth || 0;
    let lineX = x;
    if (opts.align === 'right' && opts.alignWidth != null) lineX = x + opts.alignWidth - line.width;
    else if (opts.align === 'center' && opts.alignWidth != null) lineX = x + (opts.alignWidth - line.width) / 2;

    for (let p = 0; p < line.pieces.length; p++) {
      const piece = line.pieces[p];
      let px = lineX + prefixW + piece.x;
      if (piece.spaceBefore) px += this.measureSpace(size, baseBold);
      for (let s = 0; s < piece.unit.segments.length; s++) {
        const seg = piece.unit.segments[s];
        const st = seg.style;
        const fs = size * (st.script ? 0.68 : 1);
        const isBold = baseBold || st.bold;
        doc.setFont('DejaVu', isBold ? 'bold' : 'normal');
        doc.setFontSize(fs);
        doc.setTextColor(color[0], color[1], color[2]);
        let dy = baseline;
        if (st.script === 'sup') dy -= baseMm * 0.36;
        else if (st.script === 'sub') dy += baseMm * 0.22;
        if (seg.text) {
          doc.text(seg.text, px, dy, { baseline: 'alphabetic' });
          const sw = doc.getTextWidth(seg.text);
          if (st.underline) {
            doc.setDrawColor(color[0], color[1], color[2]);
            doc.setLineWidth(0.22);
            doc.line(px, dy + 0.85, px + sw, dy + 0.85);
          }
          px += sw;
        }
      }
    }
  };

  PdfBuilder.prototype.drawLinesAt = function (lines, x, top, opts) {
    const lh = opts.lineHeight || ptMm(opts.fontSize) * 1.42;
    const baseMm = ptMm(opts.fontSize);
    let cur = top;
    for (let i = 0; i < lines.length; i++) {
      const baseline = cur + (lh + baseMm * 0.72) / 2;
      if (i === 0 && opts.prefix) {
        this.doc.setFont('DejaVu', 'bold');
        this.doc.setFontSize(opts.prefixSize || opts.fontSize * 0.95);
        this.doc.setTextColor.apply(this.doc, opts.prefixColor || opts.color || COLOR.ink);
        this.doc.text(String(opts.prefix), x - 0.0, baseline, { baseline: 'alphabetic' });
      }
      this.drawLinePieces(lines[i], x, baseline, opts);
      cur += lh;
    }
    return cur;
  };

  PdfBuilder.prototype.rich = function (html, opts) {
    const o = opts || {};
    const doc = this.doc;
    const x = o.x == null ? ML : o.x;
    const width = o.width == null ? (PAGE_W - MR - x) : o.width;
    const size = o.fontSize == null ? 9.5 : o.fontSize;
    const lh = o.lineHeight == null ? ptMm(size) * 1.42 : o.lineHeight;
    const prefix = o.prefix || null;
    const prefixW = prefix ? (o.prefixWidth != null ? o.prefixWidth : this.measurePrefix(prefix, size) + 1.6) : 0;
    const lines = this.layoutRich(html == null ? '' : String(html), {
      width: Math.max(6, width - prefixW),
      fontSize: size,
      bold: !!o.bold
    });
    const baseMm = ptMm(size);
    for (let i = 0; i < lines.length; i++) {
      if (this.y + lh > BOTTOM + 0.05) this.newPage();
      const baseline = this.y + (lh + baseMm * 0.72) / 2;
      if (i === 0 && prefix) {
        doc.setFont('DejaVu', 'bold');
        doc.setFontSize(o.prefixSize || size * 0.95);
        doc.setTextColor.apply(doc, o.prefixColor || COLOR.accent);
        doc.text(String(prefix), x, baseline, { baseline: 'alphabetic' });
      }
      this.drawLinePieces(lines[i], x, baseline, {
        fontSize: size, bold: !!o.bold, color: o.color || COLOR.ink, prefixWidth: prefixW
      });
      this.y += lh;
    }
    this.y += o.marginBottom == null ? 0 : o.marginBottom;
    return this.y;
  };

  /* ---------- Small components ---------- */
  PdfBuilder.prototype.badgeWidth = function (text, size) {
    this.doc.setFont('DejaVu', 'bold');
    this.doc.setFontSize(size || 7.5);
    return this.doc.getTextWidth(String(text)) + 4.4;
  };

  PdfBuilder.prototype.badge = function (text, x, yTop, opts) {
    const o = opts || {};
    const doc = this.doc;
    const size = o.size || 7.5;
    const h = o.h || 4.9;
    const w = o.width || this.badgeWidth(text, size);
    doc.setFillColor.apply(doc, o.bg || COLOR.soft);
    if (o.border) {
      doc.setDrawColor.apply(doc, o.border);
      doc.setLineWidth(0.25);
    } else {
      doc.setDrawColor.apply(doc, o.bg || COLOR.soft);
      doc.setLineWidth(0.2);
    }
    doc.roundedRect(x, yTop, w, h, 1.8, 1.8, 'FD');
    doc.setFont('DejaVu', 'bold');
    doc.setFontSize(size);
    doc.setTextColor.apply(doc, o.fg || COLOR.body);
    doc.text(String(text), x + 2.2, yTop + h / 2 + ptMm(size) * 0.34, { baseline: 'alphabetic' });
    return w;
  };

  PdfBuilder.prototype.hero = function (o) {
    const doc = this.doc;
    const x = ML;
    const w = CW;
    const padX = 7.2;
    const padTop = 8.0;
    const titleSize = 20.5;
    const subSize = 9.4;
    const eyebrowSize = 7.4;
    const chipSize = 7.6;
    const titleLH = ptMm(titleSize) * 1.16;
    const subLH = ptMm(subSize) * 1.43;
    const chipLH = ptMm(chipSize) * 1.42;
    const innerW = w - padX * 2;
    const titleLines = this.layoutRich(o.title, { width: innerW, fontSize: titleSize, bold: true });
    const subLines = o.subtitle ? this.layoutRich(o.subtitle, { width: innerW, fontSize: subSize }) : [];
    const chipLines = (o.chips && o.chips.length) ? this.layoutRich(o.chips.join('  ·  '), { width: innerW, fontSize: chipSize }) : [];
    const eyebrowH = o.eyebrow ? 3.8 : 0;
    const titleTopRel = padTop + eyebrowH + 4.8;
    const titleH = titleLines.length * titleLH;
    const subTopRel = titleTopRel + titleH + 2.2;
    const subH = subLines.length * subLH;
    const chipsTopRel = subTopRel + subH + (chipLines.length ? 5.2 : 0);
    const chipsH = chipLines.length * chipLH;
    const h = (chipsTopRel + chipsH) + 7.6;
    this.ensure(h + 9);
    const top = this.y;

    doc.setFillColor.apply(doc, COLOR.hero);
    doc.roundedRect(x, top, w, h, 5.2, 5.2, 'F');
    /* restrained lab-notebook accent: thin gold line + small orbit-style ring */
    doc.setFillColor.apply(doc, COLOR.heroAccent);
    doc.roundedRect(x + padX, top + padTop - 1.8, 9, 1.0, 0.5, 0.5, 'F');

    if (o.eyebrow) {
      doc.setFont('DejaVu', 'bold');
      doc.setFontSize(eyebrowSize);
      doc.setTextColor.apply(doc, COLOR.heroAccent);
      doc.text(String(o.eyebrow).toUpperCase(), x + padX, top + padTop + 2.9, { baseline: 'alphabetic' });
    }
    this.drawLinesAt(titleLines, x + padX, top + titleTopRel, {
      fontSize: titleSize, lineHeight: titleLH, bold: true, color: [255, 255, 255]
    });
    if (subLines.length) {
      this.drawLinesAt(subLines, x + padX, top + subTopRel, {
        fontSize: subSize, lineHeight: subLH, color: COLOR.heroMuted
      });
    }
    if (chipLines.length) {
      this.drawLinesAt(chipLines, x + padX, top + chipsTopRel, {
        fontSize: chipSize, lineHeight: chipLH, color: COLOR.heroChip
      });
    }
    this.y = top + h + 7.0;
  };

  PdfBuilder.prototype.sectionTitle = function (text, opts) {
    const o = opts || {};
    const size = o.fontSize || 15.5;
    const lh = ptMm(size) * 1.2;
    this.ensure(lh * 2 + 12);
    this.y += o.spaceBefore == null ? 2.0 : o.spaceBefore;
    const top = this.y;
    this.doc.setFillColor.apply(this.doc, COLOR.accent);
    this.doc.roundedRect(ML, top, 11, 1.2, 0.6, 0.6, 'F');
    this.y += 3.0;
    this.rich(text, { fontSize: size, lineHeight: lh, bold: true, color: COLOR.ink, marginBottom: 2.0 });
    this.doc.setDrawColor.apply(this.doc, COLOR.line);
    this.doc.setLineWidth(0.3);
    this.doc.line(ML, this.y - 0.8, ML + CW, this.y - 0.8);
    this.y += 2.4;
  };

  PdfBuilder.prototype.subsectionTitle = function (text) {
    this.ensure(13);
    this.y += 1.0;
    const doc = this.doc;
    const top = this.y;
    doc.setFillColor.apply(doc, COLOR.soft);
    doc.setDrawColor.apply(doc, COLOR.softBorder);
    doc.setLineWidth(0.25);
    doc.roundedRect(ML, top, CW, 7.6, 2.0, 2.0, 'FD');
    doc.setFont('DejaVu', 'bold');
    doc.setFontSize(8.6);
    doc.setTextColor.apply(doc, COLOR.accentDark);
    doc.text(String(text), ML + 3.2, top + 3.8 + ptMm(8.6) * 0.34, { baseline: 'alphabetic' });
    this.y = top + 7.6 + 3.2;
  };

  PdfBuilder.prototype.calloutMetrics = function (label, html, opts) {
    const o = opts || {};
    const x = o.x == null ? ML : o.x;
    const w = o.width == null ? (ML + CW - x) : o.width;
    const padX = 3.4;
    const padY = 2.7;
    const size = o.fontSize || 9.0;
    const lh = o.lineHeight || ptMm(size) * 1.42;
    const innerX = x + padX + 1.2;
    const innerW = w - (padX * 2) - 1.2;
    const textLines = this.layoutRich(html == null ? '' : String(html), { width: innerW, fontSize: size });
    const labelH = label ? 4.0 : 0;
    const contentH = textLines.length * lh;
    const h = padY + labelH + contentH + padY - (label ? 0.4 : 0);
    return { x: x, w: w, padY: padY, lh: lh, size: size, innerX: innerX, textLines: textLines, labelH: labelH, h: h };
  };

  PdfBuilder.prototype.calloutHeight = function (label, html, opts) {
    const o = opts || {};
    const m = this.calloutMetrics(label, html, o);
    return m.h + 2.6 + (o.marginBottom == null ? 3.0 : o.marginBottom);
  };

  PdfBuilder.prototype.callout = function (label, html, palette, opts) {
    const o = opts || {};
    const doc = this.doc;
    const m = this.calloutMetrics(label, html, o);
    const x = m.x, w = m.w, padY = m.padY, lh = m.lh, size = m.size, innerX = m.innerX, textLines = m.textLines, labelH = m.labelH, h = m.h;
    const labelSize = 7.0;
    this.ensure(h + 2.6);
    const top = this.y;
    doc.setFillColor.apply(doc, palette.bg);
    doc.setDrawColor.apply(doc, palette.border || palette.bg);
    doc.setLineWidth(0.28);
    doc.roundedRect(x, top, w, h, 2.3, 2.3, 'FD');
    doc.setFillColor.apply(doc, palette.fg);
    doc.roundedRect(x, top, 1.5, h, 0.7, 0.7, 'F');
    let cy = top + padY;
    if (label) {
      doc.setFont('DejaVu', 'bold');
      doc.setFontSize(labelSize);
      doc.setTextColor.apply(doc, palette.fg);
      doc.text(String(label).toUpperCase(), innerX, cy + 2.6, { baseline: 'alphabetic' });
      cy += labelH;
    }
    this.drawLinesAt(textLines, innerX, cy, {
      fontSize: size, lineHeight: lh, color: o.color || COLOR.ink
    });
    this.y = top + h + (o.marginBottom == null ? 3.0 : o.marginBottom);
    return h;
  };

  PdfBuilder.prototype.statCards = function (items, opts) {
    const o = opts || {};
    const doc = this.doc;
    const cols = o.cols || 3;
    const gap = 3.0;
    const h = o.height || 16.2;
    const cw = (CW - gap * (cols - 1)) / cols;
    const rows = Math.ceil(items.length / cols);
    this.ensure(rows * (h + gap) + 2);
    const top0 = this.y;
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      const r = Math.floor(i / cols);
      const c = i % cols;
      const x = ML + c * (cw + gap);
      const top = top0 + r * (h + gap);
      doc.setFillColor.apply(doc, it.bg || COLOR.soft);
      doc.setDrawColor.apply(doc, it.border || COLOR.softBorder);
      doc.setLineWidth(0.28);
      doc.roundedRect(x, top, cw, h, 2.4, 2.4, 'FD');
      doc.setFont('DejaVu', 'bold');
      doc.setFontSize(15.5);
      doc.setTextColor.apply(doc, it.color || COLOR.ink);
      doc.text(String(it.value), x + 3.6, top + 8.2, { baseline: 'alphabetic' });
      doc.setFont('DejaVu', 'normal');
      doc.setFontSize(7.1);
      doc.setTextColor.apply(doc, COLOR.muted);
      doc.text(String(it.label || ''), x + 3.6, top + 12.2, { baseline: 'alphabetic', maxWidth: cw - 6.5 });
    }
    this.y = top0 + rows * (h + gap) + (o.marginBottom == null ? 2.5 : o.marginBottom);
  };

  PdfBuilder.prototype.table = function (headers, rows, widths, opts) {
    const o = opts || {};
    const doc = this.doc;
    const size = o.fontSize || 7.9;
    const lh = ptMm(size) * 1.38;
    const padX = 1.9;
    const padY = 2.0;
    const aligns = o.aligns || headers.map(function (_, i) { return i === 0 ? 'left' : 'right'; });

    const self = this;
    function buildRow(cells, isHeader) {
      const layouts = cells.map(function (cell, i) {
        return self.layoutRich(String(cell == null ? '' : cell), {
          width: Math.max(6, widths[i] - padX * 2), fontSize: size, bold: isHeader
        });
      });
      const maxLines = layouts.reduce(function (m, lines) { return Math.max(m, lines.length); }, 1);
      return { layouts: layouts, height: maxLines * lh + padY * 2 };
    }

    function drawRow(row, isHeader, shade) {
      const top = self.y;
      if (isHeader) {
        doc.setFillColor.apply(doc, COLOR.soft);
        doc.roundedRect(ML, top, CW, row.height, 1.6, 1.6, 'F');
      } else if (shade) {
        doc.setFillColor(250, 251, 248);
        doc.rect(ML, top, CW, row.height, 'F');
      }
      let x = ML;
      for (let i = 0; i < row.layouts.length; i++) {
        const lines = row.layouts[i];
        const blockH = lines.length * lh;
        const blockTop = top + (row.height - blockH) / 2;
        self.drawLinesAt(lines, x + padX, blockTop, {
          fontSize: size, lineHeight: lh, bold: isHeader, color: isHeader ? COLOR.ink : COLOR.body,
          align: aligns[i], alignWidth: widths[i] - padX * 2
        });
        x += widths[i];
      }
      doc.setDrawColor.apply(doc, COLOR.line);
      doc.setLineWidth(0.25);
      doc.line(ML, top + row.height, ML + CW, top + row.height);
    }

    const headerRow = buildRow(headers, true);
    this.ensure(headerRow.height + 24);
    drawRow(headerRow, true, false);
    this.y += headerRow.height;
    rows.forEach(function (cells, idx) {
      const row = buildRow(cells, false);
      if (self.y + row.height > BOTTOM + 0.05) {
        self.newPage();
        drawRow(buildRow(headers, true), true, false);
        self.y += headerRow.height;
      }
      drawRow(row, false, idx % 2 === 1);
      self.y += row.height;
    });
    this.y += (o.marginBottom == null ? 3.0 : o.marginBottom);
  };

  PdfBuilder.prototype.figureDims = function (fig) {
    if (!fig || !fig.src) return null;
    const emb = (window.CS.FIGURE_EMBEDS || {})[fig.src];
    if (!emb || !emb.data) return null;
    const maxW = Math.min(CW - 14, 146);
    const maxH = 76;
    let w = maxW;
    let h = w * (emb.height / emb.width);
    if (h > maxH) { h = maxH; w = h * (emb.width / emb.height); }
    const pad = 2.2;
    const capLH = ptMm(7.2) * 1.42;
    const capLines = fig.caption ? this.layoutRich(fig.caption, { width: CW - 12, fontSize: 7.2 }) : [];
    const capH = capLines.length ? (capLines.length * capLH + 1.6) : 0;
    return {
      emb: emb, w: w, h: h, pad: pad, capLH: capLH, capLines: capLines, capH: capH,
      boxH: h + pad * 2, totalH: h + pad * 2 + capH + 3.4
    };
  };

  PdfBuilder.prototype.figure = function (fig) {
    const d = this.figureDims(fig);
    if (!d) return;
    const doc = this.doc;
    const ix = ML + (CW - d.w) / 2;
    this.ensure(d.boxH + d.capH + 4.0);
    const top = this.y;
    doc.setFillColor.apply(doc, COLOR.white);
    doc.setDrawColor.apply(doc, COLOR.line);
    doc.setLineWidth(0.3);
    doc.roundedRect(ix - d.pad, top, d.w + d.pad * 2, d.boxH, 2.4, 2.4, 'FD');
    doc.addImage(d.emb.data, 'JPEG', ix, top + d.pad, d.w, d.h, undefined, 'FAST');
    let cy = top + d.boxH + 1.4;
    if (d.capLines.length) {
      this.drawLinesAt(d.capLines, ML + 6, cy, {
        fontSize: 7.2, lineHeight: d.capLH, color: COLOR.muted, align: 'center', alignWidth: CW - 12
      });
      cy += d.capH;
    }
    this.y = cy + 2.0;
  };

  PdfBuilder.prototype.questionHead = function (q, opts) {
    const o = opts || {};
    const doc = this.doc;
    this.ensure(31);
    if (o.separator) {
      doc.setDrawColor.apply(doc, COLOR.line);
      doc.setLineWidth(0.25);
      doc.line(ML, this.y, ML + CW, this.y);
      this.y += 4.2;
    }
    const top = this.y;
    let x = ML;
    const pc = PART_COLORS[q.part] || PART_COLORS[4];
    x += this.badge('Part ' + q.part, x, top, { bg: pc.soft, fg: pc.fg, border: pc.border, size: 7.3 }) + 1.8;
    x += this.badge((q.set === 'try' ? 'Try It ' : 'Q ') + q.number, x, top, {
      bg: COLOR.accentSoft, fg: COLOR.accentDark, border: COLOR.accentBorder, size: 7.3
    }) + 1.8;
    let statusW = 0;
    if (o.status) {
      statusW = this.badgeWidth(o.status.text, 7.1);
      this.badge(o.status.text, ML + CW - statusW, top, {
        bg: o.status.bg, fg: o.status.fg, border: o.status.border, size: 7.1, width: statusW
      });
    }
    const avail = CW - (x - ML) - statusW - 2.5;
    if (q.topic && avail > 26) {
      doc.setFont('DejaVu', 'normal');
      doc.setFontSize(7.8);
      let t = String(q.topic).replace(/<[^>]+>/g, '');
      const full = t;
      while (t.length > 4 && doc.getTextWidth(t) > avail) t = t.slice(0, -1);
      if (t !== full) t = t.replace(/[\s,;:.\-]+$/g, '') + '…';
      doc.setTextColor.apply(doc, COLOR.muted);
      doc.text(t, x, top + 3.35, { baseline: 'alphabetic' });
    }
    this.y = top + 6.8;
  };

  PdfBuilder.prototype.choiceRow = function (letter, html, opts) {
    const o = opts || {};
    const doc = this.doc;
    const x = ML;
    const w = CW;
    const size = 9.2;
    const lh = ptMm(size) * 1.38;
    const padY = 1.9;
    const textX = x + 11.2;
    const textW = w - 11.2 - 2.6;
    const lines = this.layoutRich(html, { width: textW, fontSize: size });
    const contentH = lines.length * lh;
    const h = Math.max(contentH + padY * 2, 8.2);
    this.ensure(h + 1.4);
    const top = this.y;
    doc.setFillColor.apply(doc, o.bg || COLOR.white);
    doc.setDrawColor.apply(doc, o.border || COLOR.line);
    doc.setLineWidth(0.28);
    doc.roundedRect(x, top, w, h, 2.2, 2.2, 'FD');
    const textTop = top + (h - contentH) / 2;
    const baseline = textTop + (lh + ptMm(size) * 0.72) / 2;
    const cx = x + 5.9;
    const cy = baseline - 1.05;
    doc.setFillColor.apply(doc, o.letterBg || COLOR.soft);
    doc.circle(cx, cy, 2.9, 'F');
    doc.setFont('DejaVu', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor.apply(doc, o.letterFg || COLOR.body);
    doc.text(String(letter), cx, cy + ptMm(7.5) * 0.34, { align: 'center', baseline: 'alphabetic' });
    this.drawLinesAt(lines, textX, textTop, {
      fontSize: size, lineHeight: lh, color: o.color || COLOR.body
    });
    this.y = top + h + 1.25;
  };

  PdfBuilder.prototype.solution = function (q) {
    const s = q.solution || {};
    const doc = this.doc;
    const size = 8.85;
    const lh = ptMm(size) * 1.45;
    const block = (label, text) => {
      if (!text) return;
      this.rich('<strong>' + label + '</strong> ' + text, {
        fontSize: size, lineHeight: lh, color: COLOR.body, marginBottom: 1.0
      });
    };
    block('What is asked:', s.ask);
    block('What is given:', s.given);
    block('Concept tested:', s.concept);
    block('Rule / formula:', s.rule);
    block('Why it applies:', s.why);

    this.y += 1.2;
    this.ensure(14);
    doc.setFont('DejaVu', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor.apply(doc, COLOR.accentDark);
    doc.text('STEP-BY-STEP WORKING', ML, this.y + 2.6, { baseline: 'alphabetic' });
    this.y += 4.2;
    (s.steps || []).forEach((step, i) => {
      this.rich(step, {
        prefix: (i + 1) + '.', prefixWidth: 5.4, fontSize: size, lineHeight: lh,
        color: COLOR.body, marginBottom: 0.7
      });
    });
    this.y += 1.1;
    this.callout('Final answer', s.final, PALETTE.green, { fontSize: 9.0, marginBottom: 2.6 });
    if (s.others) this.callout('Why the other choices don’t fit', s.others, PALETTE.soft, { fontSize: 8.5, marginBottom: 2.6 });
    if (q.sourceNote) this.callout('Source / accuracy note', q.sourceNote, PALETTE.blue, { fontSize: 8.3, marginBottom: 2.6 });
    this.y += 1.8;
  };

  PdfBuilder.prototype.finish = function () {
    const doc = this.doc;
    const total = doc.internal.getNumberOfPages();
    const meta = this.meta;
    const generated = U.formatDate(new Date().toISOString());
    for (let p = 1; p <= total; p++) {
      doc.setPage(p);
      /* running header */
      doc.setFont('DejaVu', 'bold');
      doc.setFontSize(7.0);
      doc.setTextColor.apply(doc, COLOR.accentDark);
      doc.text('CHEMISTRY SAAT PREPARATION', ML, 11.0, { baseline: 'alphabetic' });
      doc.setFont('DejaVu', 'normal');
      doc.setFontSize(7.0);
      doc.setTextColor.apply(doc, COLOR.muted);
      doc.text(String(meta.headerRight || meta.title || ''), ML + CW, 11.0, { align: 'right', baseline: 'alphabetic' });
      doc.setDrawColor.apply(doc, COLOR.line);
      doc.setLineWidth(0.25);
      doc.line(ML, 13.0, ML + CW, 13.0);
      /* running footer */
      doc.line(ML, 286.2, ML + CW, 286.2);
      doc.setFont('DejaVu', 'normal');
      doc.setFontSize(6.7);
      doc.setTextColor.apply(doc, COLOR.muted);
      doc.text('Generated ' + generated + '  ·  Source: zama SAAT chemistry.pdf (Parts 4–6 only)', ML, 290.6, { baseline: 'alphabetic' });
      doc.text('Page ' + p + ' of ' + total, ML + CW, 290.6, { align: 'right', baseline: 'alphabetic' });
    }
  };

  /* ======================================================================
     Shared question drawing helpers
     ====================================================================== */
  function sortedQuestions(partId) {
    return DATA.questionsByPart(partId).slice().sort(function (a, b) {
      if (a.set !== b.set) return a.set === 'bank' ? -1 : 1;
      return Number(a.number.split('.')[1]) - Number(b.number.split('.')[1]);
    });
  }

  function choicePresentations(q, marks) {
    const m = marks || {};
    return q.choices.map(function (c) {
      let bg = COLOR.white;
      let border = COLOR.line;
      let letterBg = COLOR.soft;
      let letterFg = COLOR.body;
      let color = COLOR.body;
      let extra = '';
      if (m.selected && m.selected === c.id) {
        if (c.id === q.correctAnswer) {
          bg = COLOR.goodBg; border = COLOR.goodBorder; letterBg = COLOR.good; letterFg = [255, 255, 255]; color = COLOR.ink;
          extra = ' <strong>✓ Your answer — correct</strong>';
        } else {
          bg = COLOR.badBg; border = COLOR.badBorder; letterBg = COLOR.bad; letterFg = [255, 255, 255]; color = COLOR.ink;
          extra = ' <strong>✗ Your answer</strong>';
        }
      } else if (m.correct && c.id === q.correctAnswer) {
        bg = COLOR.goodBg; border = COLOR.goodBorder; letterBg = COLOR.good; letterFg = [255, 255, 255]; color = COLOR.ink;
        extra = ' <strong>✓ Correct answer</strong>';
      } else if (m.wrongAnswers && m.wrongAnswers.indexOf(c.id) !== -1) {
        bg = COLOR.badBg; border = COLOR.badBorder; letterBg = COLOR.bad; letterFg = [255, 255, 255]; color = COLOR.ink;
        extra = ' <strong>✗ Wrong attempt</strong>';
      }
      return { id: c.id, html: c.text + extra, opts: { bg: bg, border: border, letterBg: letterBg, letterFg: letterFg, color: color } };
    });
  }

  PdfBuilder.prototype.choiceRowHeight = function (html) {
    const size = 9.2;
    const lh = ptMm(size) * 1.38;
    const textW = CW - 11.2 - 2.6;
    const lines = this.layoutRich(html, { width: textW, fontSize: size });
    return Math.max(lines.length * lh + 3.8, 8.2) + 1.25;
  };

  PdfBuilder.prototype.estimateIntroHeight = function (q, opts) {
    const o = opts || {};
    let h = 6.8;
    const stemLH = ptMm(10.2) * 1.45;
    h += this.layoutRich(q.question, { width: CW, fontSize: 10.2 }).length * stemLH + 1.8;
    const fd = this.figureDims(q.figure);
    if (fd) h += fd.totalH;
    const pres = choicePresentations(q, o.marks || {});
    for (let i = 0; i < pres.length; i++) h += this.choiceRowHeight(pres[i].html);
    h += 1.8;
    if (o.hint && q.hint) h += this.calloutHeight('Hint', q.hint, { fontSize: 8.8, marginBottom: 2.8 });
    return h;
  };

  PdfBuilder.prototype.ensureIntro = function (q, opts) {
    const need = this.estimateIntroHeight(q, opts);
    const capacity = BOTTOM - TOP - 4;
    if (need <= capacity) this.ensure(need + 0.6);
    else this.ensure(32);
  };

  function drawChoices(pb, q, marks) {
    choicePresentations(q, marks).forEach(function (p) {
      pb.choiceRow(p.id, p.html, p.opts);
    });
    pb.y += 1.8;
  }

  function drawQuestionStem(pb, q) {
    pb.rich(q.question, {
      fontSize: 10.2, lineHeight: ptMm(10.2) * 1.45, color: COLOR.ink, marginBottom: 1.8
    });
    pb.figure(q.figure);
  }

  function drawQuestionBody(pb, q, opts) {
    const o = opts || {};
    drawQuestionStem(pb, q);
    drawChoices(pb, q, o.marks || {});
    if (o.hint && q.hint) pb.callout('Hint', q.hint, PALETTE.amber, { fontSize: 8.8, marginBottom: 2.8 });
    if (o.solution) pb.solution(q);
  }

  /* ======================================================================
     Report 1 — Solved / Unsolved questions
     ====================================================================== */
  function buildQuestionsPdf(options) {
    const o = options || {};
    const solved = !!o.solved;
    const partArg = o.part == null ? 'all' : String(o.part);
    if (partArg !== 'all' && ['4', '5', '6'].indexOf(partArg) === -1) throw new Error('Unknown part selection for PDF export.');
    const parts = partArg === 'all' ? [4, 5, 6] : [Number(partArg)];
    const scopeName = partArg === 'all' ? 'Parts 4, 5 and 6' : 'Part ' + partArg;
    let total = 0;
    parts.forEach(function (pid) { total += sortedQuestions(pid).length; });
    const title = solved ? 'Solved Questions — ' + scopeName : 'Unsolved Question Paper — ' + scopeName;
    const subtitle = solved
      ? 'Every original question from the selected parts with its verified correct answer, hint, complete worked solution, notes on wrong choices and source accuracy notes.'
      : 'A clean practice paper containing only the original questions and answer choices — no answers, hints or explanations are included.';
    const pb = new PdfBuilder({
      title: title,
      headerRight: (solved ? 'Solved Questions' : 'Unsolved Questions') + ' · ' + scopeName
    });
    pb.hero({
      eyebrow: 'Chemistry SAAT Preparation',
      title: title,
      subtitle: subtitle,
      chips: [
        total + ' questions', scopeName,
        solved ? 'With answers & full solutions' : 'Questions only — no answers included',
        'Source: zama SAAT chemistry.pdf'
      ]
    });

    const capacity = BOTTOM - TOP - 4;
    const optsFor = function (q) {
      return { marks: solved ? { correct: true } : {}, hint: solved, solution: solved };
    };
    parts.forEach(function (pid, pIdx) {
      const part = DATA.getPart(pid);
      const qs = sortedQuestions(pid);
      const bankCount = qs.filter(function (q) { return q.set === 'bank'; }).length;
      if (pIdx > 0) pb.newPage();
      const firstNeed = pb.estimateIntroHeight(qs[0], optsFor(qs[0]));
      if (pIdx === 0 && firstNeed <= capacity && pb.y + 25 + firstNeed > BOTTOM) pb.newPage();
      pb.sectionTitle('Part ' + pid + ' — ' + part.name + '  (' + qs.length + ' questions)');
      qs.forEach(function (q, idx) {
        const qOpts = optsFor(q);
        if (q.set === 'try' && idx === bankCount) {
          const need = pb.estimateIntroHeight(q, qOpts);
          if (need <= capacity) pb.ensure(10.8 + need + 0.6); else pb.ensure(38);
          pb.subsectionTitle('Try It quiz — printed numbers ' + pid + '.1–' + pid + '.10');
        }
        pb.ensureIntro(q, qOpts);
        pb.questionHead(q, { separator: idx > 0 });
        drawQuestionBody(pb, q, qOpts);
      });
    });

    pb.finish();
    const fname = 'chemistry-saat-' + (solved ? 'solved' : 'unsolved') + '-' + (partArg === 'all' ? 'all-parts' : 'part-' + partArg) + '.pdf';
    saveDoc(pb, fname);
    return fname;
  }

  /* ======================================================================
     Report 2 — Mistakes report
     ====================================================================== */
  function buildMistakesPdf() {
    const list = window.CS.Mistakes.list('all');
    const counts = window.CS.Mistakes.counts();
    const pb = new PdfBuilder({ title: 'Mistakes Report', headerRight: 'Mistakes Report · Chemistry SAAT Preparation' });
    pb.hero({
      eyebrow: 'Chemistry SAAT Preparation',
      title: 'Mistakes Report',
      subtitle: 'Questions answered incorrectly after two practice attempts, with your answers, the correct answers, full explanations and review status.',
      chips: [
        counts.total + (counts.total === 1 ? ' mistake' : ' mistakes'),
        counts.pending + ' need review',
        counts.reviewed + ' understood',
        'Source: zama SAAT chemistry.pdf'
      ]
    });
    pb.statCards([
      { label: 'Total mistakes logged', value: counts.total },
      { label: 'Not yet reviewed', value: counts.pending, color: COLOR.warn, bg: COLOR.warnBg, border: COLOR.warnBorder },
      { label: 'Successfully reviewed', value: counts.reviewed, color: COLOR.good, bg: COLOR.goodBg, border: COLOR.goodBorder }
    ], { cols: 3, marginBottom: 2.0 });

    if (!list.length) {
      pb.callout(null, 'No mistakes have been logged yet. Complete practice sessions to collect questions answered incorrectly after two attempts. They will appear here with your answers, the correct answer, explanations and review status.', PALETTE.soft, { fontSize: 9.6, marginBottom: 2 });
    } else {
      list.forEach(function (m, idx) {
        const q = m.question;
        if (!q) return;
        const st = m.status === 'reviewed' ? STATUS.reviewed : STATUS.pending;
        pb.ensureIntro(q, { marks: { correct: true, wrongAnswers: m.wrongAnswers || [] }, hint: false });
        pb.questionHead(q, { separator: true, status: st });
        const first = U.formatDate(m.firstMissedAt || m.date);
        const last = U.formatDate(m.lastMissedAt || m.date);
        pb.rich(
          '<strong>Mistake record:</strong> Missed ' + (m.timesMissed || 1) + '× · Attempts when logged: 2 · First missed: ' + esc(first) + ' · Last missed: ' + esc(last) +
          (m.reviewedAt ? ' · Last reviewed: ' + esc(U.formatDate(m.reviewedAt)) : ''),
          { fontSize: 8.0, lineHeight: ptMm(8.0) * 1.45, color: COLOR.muted, marginBottom: 2.0 }
        );
        drawQuestionStem(pb, q);
        drawChoices(pb, q, { correct: true, wrongAnswers: m.wrongAnswers || [] });
        const wrongHtml = (m.wrongTexts || []).map(function (w) {
          return '<strong>' + esc(w.id) + '</strong> — ' + (w.text || DATA.choiceText(q, w.id));
        }).join('<br>');
        pb.callout('Your incorrect answers', wrongHtml || '—', PALETTE.red, { fontSize: 8.8, marginBottom: 2.5 });
        pb.callout('Correct answer', '<strong>' + esc(q.correctAnswer) + '</strong> — ' + DATA.choiceText(q, q.correctAnswer), PALETTE.green, { fontSize: 8.8, marginBottom: 2.5 });
        pb.solution(q);
      });
    }
    pb.finish();
    const fname = 'chemistry-saat-mistakes-report.pdf';
    saveDoc(pb, fname);
    return fname;
  }

  /* ======================================================================
     Report 3 — Final exam result & full review
     ====================================================================== */
  function buildExamReportPdf(resultId) {
    const history = window.CS.Progress.state.exam.history || [];
    const r = resultId ? history.find(function (x) { return x.id === resultId; }) : history[0];
    if (!r) { U.toast('No exam result is available yet. Complete a final exam first.', 'info'); return null; }
    const scopeName = String(r.scope) === 'all' ? 'All Parts' : 'Part ' + r.scope;
    const pb = new PdfBuilder({
      title: 'Final Exam Result & Performance Report',
      headerRight: 'Final Exam Result · ' + (r.date || '').slice(0, 10)
    });
    pb.hero({
      eyebrow: 'Chemistry SAAT Preparation',
      title: 'Final Exam Result & Performance Report',
      subtitle: 'Your scored Chemistry Final Exam with part-by-part performance and a complete review of all 42 questions, including answers, explanations and solutions.',
      chips: [
        U.formatDate(r.date), scopeName, 'Score: ' + U.fmtPct(r.percent),
        r.correct + '/' + r.total + ' correct', 'Timer: ' + r.timerMinutes + ' min',
        'Time taken: ' + U.formatDuration(r.timeTakenSec)
      ]
    });
    pb.statCards([
      { label: 'Total questions', value: r.total },
      { label: 'Correct answers', value: r.correct, color: COLOR.good, bg: COLOR.goodBg, border: COLOR.goodBorder },
      { label: 'Incorrect answers', value: r.incorrect, color: COLOR.bad, bg: COLOR.badBg, border: COLOR.badBorder },
      { label: 'Unanswered', value: r.unanswered, color: COLOR.warn, bg: COLOR.warnBg, border: COLOR.warnBorder },
      { label: 'Final percentage', value: U.fmtPct(r.percent), color: COLOR.accentDark, bg: COLOR.accentSoft, border: COLOR.accentBorder },
      { label: 'Time taken', value: U.formatDuration(r.timeTakenSec), color: COLOR.gold, bg: COLOR.goldBg, border: COLOR.goldBorder }
    ], { cols: 3 });

    pb.sectionTitle('Part-by-part performance');
    const tableRows = (r.partStats || []).map(function (p) {
      return [
        'Part ' + p.part + ' — ' + p.name,
        String(p.total), String(p.correct), String(p.incorrect), String(p.unanswered), U.fmtPct(p.percent)
      ];
    });
    pb.table(
      ['Part', 'Questions', 'Correct', 'Incorrect', 'Unanswered', 'Score'],
      tableRows,
      [66, 20, 20, 21, 27, 26],
      { aligns: ['left', 'right', 'right', 'right', 'right', 'right'], marginBottom: 3.5 }
    );

    pb.newPage();
    pb.sectionTitle('Complete question-by-question review', { spaceBefore: 0 });
    (r.details || []).forEach(function (d, i) {
      const q = DATA.getQuestion(d.questionId);
      if (!q) return;
      const st = d.selected == null ? STATUS.unanswered : (d.isCorrect ? STATUS.correct : STATUS.incorrect);
      pb.ensureIntro(q, { marks: { correct: true, selected: d.selected }, hint: false });
      pb.questionHead(q, { separator: i > 0, status: st });
      drawQuestionStem(pb, q);
      drawChoices(pb, q, { correct: true, selected: d.selected });
      const yourAns = d.selected == null ? 'Not answered' : esc(d.selected) + ' — ' + DATA.choiceText(q, d.selected);
      const correctAns = esc(d.correctAnswer) + ' — ' + DATA.choiceText(q, q.correctAnswer);
      const palette = d.selected == null ? PALETTE.amber : (d.isCorrect ? PALETTE.green : PALETTE.red);
      pb.callout('Answer summary',
        '<strong>Your answer:</strong> ' + yourAns + '<br>' +
        '<strong>Correct answer:</strong> ' + correctAns + '<br>' +
        '<strong>Status:</strong> ' + st.text,
        palette, { fontSize: 8.8, marginBottom: 2.6 });
      pb.solution(q);
    });

    pb.finish();
    const stamp = String(r.date || '').slice(0, 10) || 'result';
    const fname = 'chemistry-saat-exam-result-' + stamp + '.pdf';
    saveDoc(pb, fname);
    return fname;
  }

  /* ======================================================================
     Download plumbing
     ====================================================================== */
  function downloadBlob(filename, blob) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.rel = 'noopener';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    window.setTimeout(function () {
      if (a.parentNode) a.parentNode.removeChild(a);
      URL.revokeObjectURL(url);
    }, 2500);
    U.toast('PDF download started: ' + filename, 'success', 3200);
  }

  function saveDoc(pb, filename) {
    const blob = pb.doc.output('blob');
    downloadBlob(filename, blob);
  }

  function runSafe(label, fn) {
    try {
      return fn();
    } catch (err) {
      console.error('PDF export failed (' + label + '):', err);
      U.toast('PDF download failed: ' + (err && err.message ? err.message : String(err)), 'error', 5200);
      return null;
    }
  }

  /* Legacy/helper generic download kept for compatibility (Blob based). */
  function download(filename, content, mime) {
    const blob = content instanceof Blob ? content : new Blob([content], { type: (mime || 'application/pdf') });
    downloadBlob(filename, blob);
  }

  window.CS = window.CS || {};
  window.CS.Export = {
    download: download,
    questions: function (opts) { return runSafe('questions', function () { return buildQuestionsPdf(opts || {}); }); },
    mistakesReport: function () { return runSafe('mistakes report', function () { return buildMistakesPdf(); }); },
    examReport: function (resultId) { return runSafe('exam report', function () { return buildExamReportPdf(resultId); }); }
  };
})();
