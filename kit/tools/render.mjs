// node render.mjs <guide.html> <outPrefix> [--pages 1,2,3] [--no-png] [--no-sheet] [--quiet]
// node render.mjs <guide.html> --release "<what changed>"
// Renders a guide and writes:
//   <outPrefix>.pdf                the guide
//   <outPrefix>-p01.png …          one 2x image per page, to review each page at page size
//   <outPrefix>-sheet-1.png …      contact sheets (21 pages each), to review the guide at thumbnail size
// It prints how much room is left on every page ("OVER by" means content runs off the page) and the PDF check.
// Exits 1 when a page overflows, the page reports a script error, or the PDF check fails.
// --release makes the render a numbered version, the only kind handed to anyone (design decision, December 2026): it goes
// to out/v<N>/<guide>-v<N>.*, with N one more than the highest version in out/, records the version, date, kit version
// and the note in the PDF's title and subject, and adds a row to out/VERSIONS.md. A release that fails the checks is
// deleted and not recorded. Earlier versions are never touched.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";
import { PDFDocument } from "pdf-lib";
import { launch } from "./browser.mjs";
import { checkPdf, printCheck } from "./check-pdf.mjs";

const args = process.argv.slice(2);
const flag = (f) => args.includes(f);
const opt = (k) => { const i = args.indexOf(k); return i > -1 ? args[i + 1] : null; };
let [file, prefix] = args.filter((a, i) => !a.startsWith("--") && !["--pages", "--release"].includes(args[i - 1]));
const release = args.includes("--release") ? (opt("--release") || "") : null;
const usage = 'Usage: node render.mjs <guide.html> <outPrefix> [--pages 1,2,3] [--no-png] [--no-sheet] [--quiet]\n       node render.mjs <guide.html> --release "<what changed>"';
if (!file || (!prefix && release === null)) { console.error(usage); process.exit(2); }
let version = null, outDir = null;
if (release !== null) {
  if (!release.trim() || release.startsWith("--")) { console.error('--release needs a note: what changed since the last version, e.g. --release "QR code on the back cover"'); process.exit(2); }
  if (prefix || opt("--pages")) { console.error("A release is always the whole guide in out/v<N>/: give no outPrefix and no --pages."); process.exit(2); }
  const dir = path.dirname(path.resolve(file));
  outDir = path.join(dir, "out");
  const taken = fs.existsSync(outDir) ? fs.readdirSync(outDir).map((d) => Number((/^v(\d+)$/.exec(d) || [])[1] || 0)) : [];
  version = Math.max(0, ...taken) + 1;
  prefix = path.join(outDir, `v${version}`, `${path.basename(dir)}-v${version}`);
}
fs.mkdirSync(path.dirname(path.resolve(prefix)), { recursive: true });

const browser = await launch();
const page = await browser.newPage({ viewport: { width: 900, height: 1100 }, deviceScaleFactor: 2 });
const errs = [];
page.on("pageerror", (e) => errs.push(e.message));
page.on("console", (m) => {
  if (m.type() !== "error") return;
  const where = m.location() && m.location().url ? decodeURI(m.location().url.replace(/^file:\/\//, "")) : "";
  errs.push(/Failed to load resource/.test(m.text()) && where ? `Missing file: ${where}` : m.text());
});
await page.goto(pathToFileURL(path.resolve(file)).href);
await page.waitForSelector("body[data-ready='1']", { timeout: 60000 });
await page.waitForTimeout(400);

const report = await page.evaluate(() => [...document.querySelectorAll(".page")].map((pg) => {
  const body = pg.querySelector(".body");
  if (!body) return { n: pg.dataset.page, note: "no body" };
  const bb = body.getBoundingClientRect();
  const lowest = Math.max(...[...body.children].map((c) => c.getBoundingClientRect().bottom));
  let right = 0;
  body.querySelectorAll("*").forEach((el) => { const r = el.getBoundingClientRect(); if (r.width) right = Math.max(right, r.right - bb.right); });
  return { n: pg.dataset.page, room: Math.round(bb.bottom - lowest), right: Math.round(right) };
}));
const over = report.filter((r) => r.room < 0 || r.right > 1);
if (!flag("--quiet")) console.log(report.map((r) => `p${r.n}: ${r.note || (r.room < 0 ? `OVER by ${-r.room}` : `room ${r.room}`)}${r.right > 1 ? `  WIDER by ${r.right}` : ""}`).join("\n"));
if (errs.length) console.log("✗ Script errors on the page:\n  " + errs.join("\n  "));

const pages = await page.$$(".page");
const want = opt("--pages") ? opt("--pages").split(",").map(Number) : pages.map((_, i) => i + 1);
const pngs = [];
if (!flag("--no-png")) {
  for (const i of want) {
    const out = `${prefix}-p${String(i).padStart(2, "0")}.png`;
    await pages[i - 1].screenshot({ path: out });
    pngs.push(out);
  }
}
await page.pdf({ path: `${prefix}.pdf`, preferCSSPageSize: true, printBackground: true });
const docTitle = await page.title();

// contact sheets for the thumbnail review: 7 across, 21 pages a sheet
if (pngs.length && !flag("--no-sheet")) {
  const sheet = await browser.newPage({ viewport: { width: 7 * 250 + 80, height: 900 } });
  for (let s = 0; s * 21 < pngs.length; s += 1) {
    const set = pngs.slice(s * 21, s * 21 + 21);
    const html = `<body style="margin:0;background:#8f8a9c;display:grid;grid-template-columns:repeat(7,240px);gap:10px;padding:10px">${set.map((f) => `<div style="font:12px sans-serif;color:#fff">${path.basename(f)}<img src="${pathToFileURL(path.resolve(f)).href}" style="width:240px;display:block"></div>`).join("")}</body>`;
    const tmp = path.resolve(`${prefix}-_sheet.html`);
    fs.writeFileSync(tmp, html);
    await sheet.goto(pathToFileURL(tmp).href);
    await sheet.waitForTimeout(300);
    await sheet.screenshot({ path: `${prefix}-sheet-${s + 1}.png`, fullPage: true });
    fs.unlinkSync(tmp);
  }
}
await browser.close();

let stamp = null, kitVersion = "unknown";
if (version) {
  const here = path.dirname(fileURLToPath(import.meta.url));
  for (const f of [path.join(path.dirname(path.resolve(file)), "_kit", "VERSION"), path.join(here, "..", "VERSION")]) {
    if (fs.existsSync(f)) { kitVersion = fs.readFileSync(f, "utf8").trim(); break; }
  }
  if (kitVersion === "unknown") { try { kitVersion = JSON.parse(fs.readFileSync(path.join(here, "..", "..", "package.json"), "utf8")).version; } catch {} }
  const d = new Date(), p2 = (n) => String(n).padStart(2, "0");
  stamp = `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())} ${p2(d.getHours())}:${p2(d.getMinutes())}`;
  const doc = await PDFDocument.load(fs.readFileSync(`${prefix}.pdf`), { updateMetadata: false });
  doc.setTitle(`${docTitle} · v${version}`);
  doc.setSubject(`Version ${version}, ${stamp}, kit ${kitVersion}: ${release}`);
  doc.setKeywords([`v${version}`]);
  fs.writeFileSync(`${prefix}.pdf`, await doc.save({ useObjectStreams: false }));
}

const check = await checkPdf(`${prefix}.pdf`);
printCheck(check);
if (over.length) console.log(`✗ ${over.length} page(s) overflow: ${over.map((r) => `p${r.n}`).join(", ")}`);
const failed = over.length || errs.length || !check.ok;
if (version) {
  if (failed) {
    fs.rmSync(path.dirname(prefix), { recursive: true, force: true });
    console.log(`✗ Not released: fix the problems above and release again (v${version} was deleted and not recorded).`);
  } else {
    const log = path.join(outDir, "VERSIONS.md");
    if (!fs.existsSync(log)) fs.writeFileSync(log, `# Versions of ${docTitle}\n\nEvery PDF handed to anyone is one of these. Never edit or delete a row, and never overwrite a version.\n\n| Version | Date | Kit | What changed |\n|---|---|---|---|\n`);
    fs.appendFileSync(log, `| v${version} | ${stamp} | ${kitVersion} | ${release.replace(/\|/g, "/").replace(/\s*\n\s*/g, " ")} |\n`);
    console.log(`✓ Released v${version}: ${path.relative(process.cwd(), `${prefix}.pdf`)} (recorded in ${path.relative(process.cwd(), log)})`);
  }
}
process.exit(failed ? 1 : 0);
