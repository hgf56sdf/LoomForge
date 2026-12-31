/* ==========================================================================
   downloads.js — original PDFs, solved/unsolved printable study packs.
   Packs are self-contained HTML (embedded diagrams) that open in a new tab;
   the browser's Print → Save as PDF turns them into PDFs with no backend.
   ========================================================================== */
(function () {
  "use strict";

  const { esc, icon } = Utils;

  function packCount(source, section) {
    return section === "all" || section == null
      ? BIO_DATA.bySource(source).length
      : BIO_DATA.bySection(source, section).length;
  }

  function sectionLabel(source, section) {
    return section === "all" || section == null
      ? "Complete resource · Sections 3–5"
      : `Section ${section} · ${BIO_DATA.sectionTitle(source, section)}`;
  }

  function slug(source, section, solved) {
    const base = source === "zama" ? "zama-saat-biology" : "abdulkareem";
    const sec = section === "all" || section == null ? "full" : "section-" + section;
    return `${base}-${sec}-${solved ? "solved" : "unsolved"}.html`;
  }

  function packTitle(source, section, solved) {
    const meta = BIO_DATA.SOURCES[source];
    const sec = section === "all" || section == null ? "Complete resource" : `Section ${section} — ${BIO_DATA.sectionTitle(source, section)}`;
    return `${meta.title} · ${sec} · ${solved ? "Solved Study Pack" : "Unsolved Practice Paper"}`;
  }

  function renderQuestion(q, solved) {
    const opts = BIO_DATA.options(q);
    const labels = BIO_DATA.labels(q);
    const correct = BIO_DATA.answerLabel(q);
    const img = q.image ? `<div class="img-wrap"><img src="${BIO_DATA.imageSrc(q)}" alt="${esc(q.imageAlt || "Original diagram")}"></div>` : "";
    const refLine = q.source === "zama"
      ? `PDF p. ${q.page} · booklet p. ${BIO_DATA.printedPage(q)}`
      : `PDF p. ${q.page}`;
    const tag = q.kind === "try" ? "Try It?" : (q.source === "zama" ? (q.year ? "Past exam " + q.year : "Solved MCQ") : "Question bank");
    const optHtml = opts.map(o => {
      const cls = solved && o.label === correct ? "opt correct" : "opt";
      return `<li class="${cls}"><span class="l">${esc(o.label)}.</span><span>${esc(o.text || "(blank in source)")}</span></li>`;
    }).join("");

    let answerHtml = "";
    if (solved) {
      const ansText = BIO_DATA.answerText(q) || "(blank in source)";
      answerHtml = `<div class="answer-box">
        <div class="ans">Correct answer: ${esc(correct)} — ${esc(ansText)}</div>
        ${q.explanation && q.explanation.trim()
          ? `<div class="expl"><strong>Original PDF explanation:</strong> ${esc(q.explanation)}</div>`
          : `<div class="expl"><em>Original PDF note:</em> the source gives the answer in its key but prints no worked explanation for this item.</div>`}
        <div class="coach"><strong>Added study coach explanation:</strong> ${esc(q.teaching)}</div>
        ${q.flags && q.flags.length ? `<div class="flags"><strong>Source note:</strong> ${q.flags.map(f => esc(f)).join(" ")}</div>` : ""}
      </div>`;
    }

    return `<article class="q-item">
      <div class="q-head"><span>Q ${esc(q.number)}${q.kind === "try" ? " · Try It?" : ""} · ${esc(tag)}</span><span>${esc(refLine)}</span></div>
      <div class="q-text">${esc(q.question)}</div>
      ${img}
      <ul class="opt-list">${optHtml}</ul>
      ${answerHtml}
    </article>`;
  }

  function buildPackHtml(source, section, solved) {
    const meta = BIO_DATA.SOURCES[source];
    const secs = section === "all" || section == null ? BIO_DATA.SECTIONS.filter(s => BIO_DATA.bySection(source, s).length) : [Number(section)];
    const total = secs.reduce((n, s) => n + BIO_DATA.bySection(source, s).length, 0);
    const title = packTitle(source, section, solved);
    const generated = Utils.formatDate(Date.now(), true);
    const sectionBlocks = secs.map(sec => {
      const list = BIO_DATA.bySection(source, sec);
      return `<section class="section-block">
        <h2 class="section-heading"><span>Section ${sec} · ${esc(BIO_DATA.sectionTitle(source, sec))}</span><span>${list.length} question${list.length === 1 ? "" : "s"}</span></h2>
        ${list.map(q => renderQuestion(q, solved)).join("\n")}
      </section>`;
    }).join("\n");

    const kindLine = solved
      ? "Solved study pack — original questions, original choices, correct answers, original explanations where printed, and clearly-labelled added study-coach notes."
      : "Unsolved practice paper — original questions, original choices and original diagrams only. No answers, explanations, hints or coaching notes are included.";

    const solvedCss = solved ? `
      .opt.correct { font-weight: 700; color: #14532D; }
      .answer-box { margin-top: 10px; padding: 10px 12px; border-radius: 8px; background: #F0FDF4; border: 1px solid #A7F3D0; font-size: 12px; break-inside: avoid; page-break-inside: avoid; }
      .answer-box .ans { font-weight: 700; font-size: 13px; color: #14532D; margin-bottom: 4px; }
      .expl { line-height: 1.55; color: #1F2937; margin-top: 3px; }
      .coach { margin-top: 7px; padding: 7px 10px; border-left: 3px solid #6366F1; background: #F5F3FF; border-radius: 0 6px 6px 0; color: #1F2937; line-height: 1.55; }
      .flags { margin-top: 7px; padding: 7px 10px; border: 1px solid #FDE68A; background: #FFFBEB; border-radius: 6px; font-size: 11px; color: #78350F; }
      @media print { .answer-box { font-size: 10pt; } }
    ` : "";

    const css = `
      * { box-sizing: border-box; }
      html { -webkit-text-size-adjust: 100%; }
      body { margin: 0; background: #F3F4F6; color: #111827; font-family: "Segoe UI", Arial, Helvetica, sans-serif; font-size: 13px; line-height: 1.55; }
      .toolbar { position: sticky; top: 0; z-index: 10; display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; padding: 12px 20px; background: #111827; color: #F9FAFB; box-shadow: 0 4px 16px rgba(0,0,0,.18); }
      .toolbar-text strong { display: block; font-size: 13px; }
      .toolbar-text span { display: block; font-size: 11.5px; color: #D1D5DB; }
      .toolbar button { appearance: none; border: 0; border-radius: 9px; background: #6366F1; color: #fff; font: inherit; font-weight: 700; font-size: 13px; padding: 10px 16px; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; box-shadow: 0 6px 14px -6px rgba(0,0,0,.5); }
      .toolbar button:hover { background: #4F46E5; }
      .toolbar button svg { width: 16px; height: 16px; }
      .page { max-width: 860px; margin: 24px auto 40px; background: #fff; padding: 36px 40px 42px; border-radius: 10px; box-shadow: 0 10px 34px -18px rgba(15,23,42,.28); }
      .doc-header { border-bottom: 3px solid #111827; padding-bottom: 14px; margin-bottom: 8px; display: flex; justify-content: space-between; gap: 24px; align-items: flex-start; flex-wrap: wrap; }
      .doc-kicker { font-size: 10px; letter-spacing: .14em; text-transform: uppercase; font-weight: 800; color: ${solved ? "#166534" : "#3730A3"}; margin-bottom: 6px; }
      .doc-header h1 { margin: 0 0 5px; font-family: Georgia, "Times New Roman", serif; font-size: 25px; line-height: 1.2; letter-spacing: -.01em; }
      .doc-sub { font-size: 12.5px; color: #4B5563; margin: 0; max-width: 64ch; }
      .doc-meta { text-align: right; font-size: 11px; color: #4B5563; line-height: 1.55; flex-shrink: 0; }
      .doc-meta strong { color: #111827; font-size: 12px; display: block; }
      .doc-note { margin: 10px 0 4px; padding: 10px 13px; border-radius: 8px; background: ${solved ? "#F0FDF4" : "#EEF2FF"}; border: 1px solid ${solved ? "#BBF7D0" : "#C7D2FE"}; font-size: 11.5px; color: #1F2937; }
      .section-heading { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin: 26px 0 5px; padding: 9px 13px; background: #F3F4F6; border-left: 5px solid ${solved ? "#15803D" : "#4F46E5"}; font-family: Georgia, "Times New Roman", serif; font-size: 16.5px; line-height: 1.3; }
      .section-heading span:last-child { font-family: "Segoe UI", Arial, sans-serif; font-size: 11px; font-weight: 600; color: #4B5563; white-space: nowrap; }
      .q-item { border: 1px solid #D1D5DB; border-radius: 9px; padding: 13px 15px 12px; margin: 0 0 12px; break-inside: avoid; page-break-inside: avoid; background: #fff; }
      .q-head { display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; font-size: 10px; font-weight: 700; letter-spacing: .07em; text-transform: uppercase; color: #6B7280; margin-bottom: 5px; }
      .q-head span:last-child { font-weight: 600; letter-spacing: .02em; text-transform: none; }
      .q-text { font-family: Georgia, "Times New Roman", serif; font-size: 14.5px; font-weight: 600; line-height: 1.5; margin-bottom: 7px; color: #111827; white-space: pre-wrap; overflow-wrap: anywhere; }
      .img-wrap { margin: 9px auto 10px; text-align: center; break-inside: avoid; page-break-inside: avoid; }
      .img-wrap img { max-width: 100%; max-height: 250px; width: auto; height: auto; border: 1px solid #E5E7EB; border-radius: 6px; padding: 4px; background: #fff; }
      .opt-list { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 4px 20px; }
      .opt { display: flex; gap: 6px; font-size: 12.5px; line-height: 1.45; break-inside: avoid; }
      .opt .l { font-weight: 700; min-width: 18px; flex-shrink: 0; color: #374151; }
      ${solvedCss}
      .doc-footer { margin-top: 28px; padding-top: 10px; border-top: 1px solid #D1D5DB; font-size: 10.5px; color: #6B7280; display: flex; justify-content: space-between; gap: 14px; flex-wrap: wrap; }
      @media (max-width: 640px) { .page { margin: 12px; padding: 22px 18px 28px; } .opt-list { grid-template-columns: 1fr; } .doc-meta { text-align: left; } }
      @page { size: A4; margin: 14mm 13mm; }
      @media print {
        body { background: #fff; font-size: 11.5pt; }
        .no-print { display: none !important; }
        .page { max-width: none; margin: 0; padding: 0; box-shadow: none; border-radius: 0; }
        .q-item { border-color: #9CA3AF; }
        .doc-header h1 { font-size: 22pt; }
        .q-text { font-size: 12pt; }
        .opt { font-size: 10.5pt; }
        .section-heading { break-after: avoid; page-break-after: avoid; }
        -webkit-print-color-adjust: exact; print-color-adjust: exact;
      }`;

    const toolbar = `<div class="toolbar no-print">
      <div class="toolbar-text"><strong>Printable study pack · ready for PDF</strong><span>Click Print, then choose “Save as PDF” as the destination. Margins are already set to A4.</span></div>
      <button type="button" onclick="window.print()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7" rx="1"/></svg>Print / Save as PDF</button>
    </div>`;

    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<style>${css}</style>
</head>
<body>
${toolbar}
<main class="page">
  <header class="doc-header">
    <div>
      <div class="doc-kicker">${solved ? "BioFinal · Solved Study Pack" : "BioFinal · Unsolved Practice Paper"}</div>
      <h1>${esc(meta.title)}<br>${section === "all" || section == null ? "Complete resource · Sections 3–5" : `Section ${section} — ${esc(BIO_DATA.sectionTitle(source, section))}`}</h1>
      <p class="doc-sub">${esc(meta.longDescription)}</p>
    </div>
    <div class="doc-meta"><strong>${total} original question${total === 1 ? "" : "s"}</strong>${solved ? "Answers, explanations &amp; study notes" : "Questions, choices &amp; diagrams only"}<br>Generated ${esc(generated)}<br>Source: ${source === "zama" ? "zama SAAT- Biology.pdf" : "Abdulkareem.pdf"}</div>
  </header>
  <div class="doc-note">${esc(kindLine)} Every question is transcribed from the source PDF without rewording; answer choices keep their original order.</div>
  ${sectionBlocks}
  <footer class="doc-footer"><span>BioFinal · offline Biology Final Exam Studio · ${source === "zama" ? "Zama SAAT – Biology" : "Abdulkareem"} · ${solved ? "Solved version" : "Unsolved version"}</span><span>Original diagrams are reproduced from the source PDF pages.</span></footer>
</main>
</body>
</html>`;
  }

  function openPrintable(html, fallbackFilename) {
    let w = null;
    try { w = window.open("", "_blank"); } catch (e) { w = null; }
    if (!w) {
      // Pop-up blocked (or embedded preview): download the same printable document instead.
      if (fallbackFilename) downloadHtml(html, fallbackFilename);
      UI.toast("The new tab was blocked, so the printable pack was downloaded instead. Open that HTML file and choose Print → Save as PDF.", "warning", 6500);
      return false;
    }
    w.document.open();
    w.document.write(html);
    w.document.close();
    try { w.focus(); } catch (e) { /* noop */ }
    return true;
  }

  function downloadHtml(html, filename) {
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    UI.toast(`Downloaded ${filename}`, "success");
  }

  function renderDownloads() {
    const counts = BIO_DATA.counts();
    const resources = ["zama", "abdulkareem"].map(src => {
      const meta = BIO_DATA.SOURCES[src];
      const cls = meta.accentClass;
      const c = counts.bySource[src];
      const title = src === "zama" ? "Zama SAAT – Biology" : "Abdulkareem Question Bank";
      const pages = src === "zama" ? "33 PDF pages" : "18 PDF pages";
      const file = src === "zama" ? "zama-saat-biology.pdf" : "abdulkareem.pdf";
      const size = src === "zama" ? "9.6 MB" : "1.5 MB";
      const desc = src === "zama"
        ? "The original Zama booklet: Chapters 3–5 notes, solved past-paper questions, Try It? drills, answer keys and diagrams."
        : "The original Abdulkareem booklet: 131 question-bank items for Sections 3–5, with notes, diagrams and separate section answer keys.";
      return `<article class="resource-card ${cls === "abd" ? "abd" : ""}">
        <div class="resource-card-head">
          <div class="source-logo ${cls}">${esc(meta.initial)}</div>
          <div><h3>${esc(title)}</h3><div class="resource-sub">${esc(file)}</div></div>
          <span class="badge badge-neutral">${icon("fileText", 12)} Original PDF</span>
        </div>
        <p class="resource-desc">${esc(desc)}</p>
        <div class="resource-meta">
          <span class="badge badge-outline">${pages}</span>
          <span class="badge badge-outline">${size}</span>
          <span class="badge badge-outline">${c.total} questions</span>
          <span class="badge badge-outline">${c.scored} scorable</span>
        </div>
        <div class="resource-actions">
          <a class="btn ${cls === "abd" ? "btn-abd" : "btn-zama"}" href="${meta.pdf}" download="${file}">${icon("download", 16)} Download original PDF</a>
          <a class="btn btn-secondary" href="${meta.pdf}" target="_blank" rel="noopener">${icon("eye", 16)} View PDF</a>
        </div>
      </article>`;
    }).join("");

    const groupFor = (src) => {
      const meta = BIO_DATA.SOURCES[src];
      const cls = meta.accentClass;
      const rows = [];
      rows.push({ section: "all", title: "Complete resource · Sections 3–5", note: `${BIO_DATA.bySource(src).length} questions · all sections` });
      BIO_DATA.SECTIONS.forEach(sec => {
        const list = BIO_DATA.bySection(src, sec);
        const c = BIO_DATA.sectionCount(src, sec);
        rows.push({ section: String(sec), title: `Section ${sec} · ${BIO_DATA.sectionTitle(src, sec)}`, note: `${list.length} questions${src === "zama" ? ` · ${c.main} solved + ${c.try} Try It?` : " · question bank"}` });
      });
      return `<article class="pack-group">
        <div class="pack-group-head">
          <div class="source-logo ${cls}">${esc(meta.initial)}</div>
          <div><h3>${esc(meta.name)} study packs</h3><p>${esc(meta.title)} · solved &amp; unsolved versions</p></div>
        </div>
        <div class="pack-rows">
          ${rows.map(r => {
            const solvedName = slug(src, r.section, true), unsolvedName = slug(src, r.section, false);
            return `<div class="pack-row">
              <div class="pack-row-info"><strong>${esc(r.title)}</strong><span>${esc(r.note)}</span></div>
              <div class="pack-row-actions">
                <button type="button" class="btn btn-sm ${cls === "abd" ? "btn-abd" : "btn-zama"}" data-pack-action="open" data-pack-source="${src}" data-pack-section="${r.section}" data-pack-solved="1" title="Open printable solved pack (then Print / Save as PDF)">${icon("printer", 14)} Solved pack</button>
                <button type="button" class="btn btn-sm btn-secondary" data-pack-action="open" data-pack-source="${src}" data-pack-section="${r.section}" data-pack-solved="0" title="Open printable unsolved pack (then Print / Save as PDF)">${icon("printer", 14)} Unsolved pack</button>
                <button type="button" class="icon-btn ghost sm" data-pack-action="download" data-pack-source="${src}" data-pack-section="${r.section}" data-pack-solved="1" aria-label="Download solved HTML for ${esc(r.title)}" title="Download solved HTML (${esc(solvedName)})">${icon("download", 15)}</button>
                <button type="button" class="icon-btn ghost sm" data-pack-action="download" data-pack-source="${src}" data-pack-section="${r.section}" data-pack-solved="0" aria-label="Download unsolved HTML for ${esc(r.title)}" title="Download unsolved HTML (${esc(unsolvedName)})">${icon("download", 15)}</button>
              </div>
            </div>`;
          }).join("")}
        </div>
      </article>`;
    };

    const html = `<div class="page-enter">
      <div class="page-head">
        <div>
          <span class="eyebrow">${icon("download", 14)} Downloads &amp; PDFs</span>
          <h2>Every resource and study pack, ready to print.</h2>
          <p>Download the original PDFs, or generate printable solved and unsolved packs by resource and section. All packs are offline, self-contained HTML that your browser turns into a PDF with “Save as PDF”.</p>
        </div>
      </div>

      <section class="download-hero">
        <div class="download-hero-icon">${icon("printer", 25)}</div>
        <div class="flex-1">
          <h3>How PDF download works</h3>
          <p>Click <strong>Solved pack</strong> or <strong>Unsolved pack</strong> to open a clean, print-formatted document in a new tab. Press the <strong>Print / Save as PDF</strong> button there and choose <strong>Save as PDF</strong> in your browser's print dialog. If your browser blocks the new tab, the same printable file downloads automatically instead. The diagram images are embedded, so no internet connection or server is needed. The download icon saves the printable document directly as an <code>.html</code> file.</p>
        </div>
      </section>

      <div class="print-tip">${icon("info", 17)}<div><strong>Fidelity guarantee:</strong> question text, choices, numbers, punctuation and diagrams come straight from the shared question database used by Learn, Practice and Exams. Solved packs show the correct answer, the original PDF explanation (where printed) and a clearly-labelled added study-coach note. Unsolved packs contain <strong>no answers, explanations, hints or coaching notes</strong>.</div></div>

      <div class="download-section-title">
        <div><h3>${icon("fileText", 18)} Original resources</h3><p>The source PDFs — use these as the final authority for every question.</p></div>
      </div>
      <div class="resource-grid">${resources}</div>

      <div class="download-section-title">
        <div><h3>${icon("layers", 18)} Solved &amp; unsolved study packs</h3><p>Choose a resource, then a full-resource pack or a single section. 16 printable packs in total.</p></div>
        <div class="btn-group">
          <span class="badge badge-success">${icon("checkCircle", 12)} Solved = answers included</span>
          <span class="badge badge-neutral">${icon("fileText", 12)} Unsolved = questions only</span>
        </div>
      </div>
      <div class="pack-grid">${groupFor("zama")}${groupFor("abdulkareem")}</div>

      <section class="download-hero" style="margin-top:22px">
        <div class="download-hero-icon">${icon("shield", 25)}</div>
        <div class="flex-1">
          <h3>What each pack contains</h3>
          <div class="grid-2" style="margin-top:10px">
            <div class="card-soft" style="padding:13px"><h4 style="display:flex;align-items:center;gap:7px;color:var(--success-strong)">${icon("checkCircle", 16)} Solved pack</h4><p class="small muted mb-0">Every original question, its original choices in order, embedded diagrams, the correct answer, the original PDF explanation where available, a clearly labelled study-coach explanation and any source notes.</p></div>
            <div class="card-soft" style="padding:13px"><h4 style="display:flex;align-items:center;gap:7px">${icon("fileText", 16)} Unsolved pack</h4><p class="small muted mb-0">Every original question, its original choices in order and every embedded diagram. Nothing that reveals an answer is included — perfect for a mock paper or a fresh attempt.</p></div>
          </div>
        </div>
      </section>
    </div>`;

    document.getElementById("main").innerHTML = `<div class="main-inner">${html}</div>`;

    document.querySelectorAll("[data-pack-action]").forEach(btn => {
      btn.addEventListener("click", () => {
        const src = btn.getAttribute("data-pack-source");
        const sec = btn.getAttribute("data-pack-section");
        const solved = btn.getAttribute("data-pack-solved") === "1";
        const action = btn.getAttribute("data-pack-action");
        const filename = slug(src, sec === "all" ? "all" : sec, solved);
        const htmlPack = buildPackHtml(src, sec === "all" ? "all" : Number(sec), solved);
        if (action === "open") {
          const ok = openPrintable(htmlPack, filename);
          if (ok) UI.toast(`${solved ? "Solved" : "Unsolved"} pack opened in a new tab — use Print / Save as PDF.`, "info", 4200);
        } else {
          downloadHtml(htmlPack, filename);
        }
      });
    });
  }

  window.Downloads = { render: renderDownloads, buildPackHtml, slug };
})();
