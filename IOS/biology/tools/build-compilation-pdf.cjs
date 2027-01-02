/* ==========================================================================
   build-compilation-pdf.cjs — regenerates the Compilation Questions PDFs.
   Builds the same printable HTML that the site's Downloads page creates,
   then asks Microsoft Edge (headless) to print it to A4 PDF.

   Usage (from the project root):
     node tools/build-compilation-pdf.cjs

   Outputs:
     resources/compilation/saat-biology-compilation-questions.pdf           (solved)
     resources/compilation/saat-biology-compilation-questions-unsolved.pdf  (unsolved)
   ========================================================================== */
"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");
const { pathToFileURL } = require("url");

const ROOT = path.resolve(__dirname, "..");
const OUT_DIR = path.join(ROOT, "resources", "compilation");
const BUILD_DIR = path.join(os.tmpdir(), "biofinal-compilation-build");

function findEdge() {
  const candidates = [
    process.env.BIOFINAL_BROWSER,
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe"
  ].filter(Boolean);
  for (const p of candidates) if (fs.existsSync(p)) return p;
  throw new Error("No Chromium browser found. Set BIOFINAL_BROWSER to msedge.exe or chrome.exe.");
}

function loadSiteContext() {
  const sandbox = {
    console,
    window: null,
    document: {
      addEventListener() {}, removeEventListener() {},
      getElementById() { return null; }, querySelector() { return null; },
      querySelectorAll() { return []; }, body: { appendChild() {}, classList: { add() {}, remove() {}, toggle() {} } }
    },
    URL: { createObjectURL() { return ""; }, revokeObjectURL() {} },
    Blob: function () {},
    setTimeout, clearTimeout
  };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  const run = (rel) => {
    const file = path.join(ROOT, rel);
    vm.runInContext(fs.readFileSync(file, "utf8"), sandbox, { filename: file });
  };
  run("js/utils.js");
  run("data/compilation-image-data.js");
  run("data/compilation.js");
  run("js/data.js");
  run("js/downloads.js");
  return sandbox;
}

function printToPdf(browser, htmlPath, pdfPath) {
  const profile = path.join(BUILD_DIR, "edge-profile");
  fs.rmSync(profile, { recursive: true, force: true });
  fs.mkdirSync(profile, { recursive: true });
  fs.rmSync(pdfPath, { force: true });
  const args = [
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-extensions",
    "--user-data-dir=" + profile,
    "--no-pdf-header-footer",
    "--print-to-pdf-no-header",
    "--print-to-pdf=" + pdfPath,
    pathToFileURL(htmlPath).href
  ];
  try {
    execFileSync(browser, args, { stdio: "pipe", timeout: 120000 });
  } catch (e) {
    const msg = e && e.stderr ? e.stderr.toString() : String(e);
    throw new Error("Browser print failed for " + path.basename(htmlPath) + ": " + msg);
  }
  if (!fs.existsSync(pdfPath) || fs.statSync(pdfPath).size < 10000) {
    throw new Error("PDF was not created: " + pdfPath);
  }
}

function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.mkdirSync(BUILD_DIR, { recursive: true });
  const ctx = loadSiteContext();
  const browser = findEdge();

  const targets = [
    { solved: true, html: "compilation-solved.html", pdf: "saat-biology-compilation-questions.pdf" },
    { solved: false, html: "compilation-unsolved.html", pdf: "saat-biology-compilation-questions-unsolved.pdf" }
  ];

  for (const t of targets) {
    const html = ctx.Downloads.buildPackHtml("compilation", "all", t.solved);
    const htmlPath = path.join(BUILD_DIR, t.html);
    fs.writeFileSync(htmlPath, html, "utf8");
    const pdfPath = path.join(OUT_DIR, t.pdf);
    printToPdf(browser, htmlPath, pdfPath);
    console.log(`${t.solved ? "Solved" : "Unsolved"} PDF: ${path.relative(ROOT, pdfPath)} (${(fs.statSync(pdfPath).size / 1024).toFixed(0)} KB, ${(html.length / 1024).toFixed(0)} KB HTML)`);
  }
  const count = ctx.BIO_DATA.bySource("compilation").length;
  console.log(`Questions included: ${count} (Sections ${ctx.BIO_DATA.sectionsFor("compilation").join(", ")})`);
}

main();
