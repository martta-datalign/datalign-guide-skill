// node cover-contrast.mjs <guide.html>
// For a city guide's photo cover: measures the photograph behind each line of cover type (logo, series label, title, lead)
// and reports the contrast black and white type would get against the worst 5% of that background.
// The title needs 3:1 or more, the smaller lines 4.5:1. Exits 1 when neither ink passes.
import path from "node:path";
import { pathToFileURL } from "node:url";
import { launch } from "./browser.mjs";

const file = process.argv[2];
if (!file) { console.error("Usage: node cover-contrast.mjs <guide.html>"); process.exit(2); }
const b = await launch();
const p = await b.newPage({ viewport: { width: 900, height: 1100 }, deviceScaleFactor: 2 });
await p.goto(pathToFileURL(path.resolve(file)).href);
await p.waitForSelector("body[data-ready='1']", { timeout: 60000 });
await p.waitForTimeout(400);
const parts = { logo: ".cover .logo", series: ".cover .cv .series", title: ".cover h1", lead: ".cover .cv .lead" };
const boxes = await p.evaluate((parts) => {
  const cover = document.querySelector(".page.cover");
  if (!cover || !cover.classList.contains("photo")) return null;
  const c = cover.getBoundingClientRect(), out = {};
  for (const [k, sel] of Object.entries(parts)) {
    const el = cover.querySelector(sel);
    if (!el) continue;
    const r = el.getBoundingClientRect();
    out[k] = { x: r.left - c.left, y: r.top - c.top, w: r.width, h: r.height };
  }
  cover.querySelectorAll(".logo, .cv").forEach((el) => { el.style.visibility = "hidden"; });   // measure the photo, not the type
  return out;
}, parts);
if (!boxes) { console.log("No photo cover in this guide."); await b.close(); process.exit(0); }
const shot = (await p.locator(".page.cover").screenshot()).toString("base64");
const q = await b.newPage();
const res = await q.evaluate(async ({ shot, boxes }) => {
  const img = new Image();
  img.src = `data:image/png;base64,${shot}`;
  await img.decode();
  const cv = document.createElement("canvas"); cv.width = img.width; cv.height = img.height;
  const ctx = cv.getContext("2d"); ctx.drawImage(img, 0, 0);
  const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  const out = {};
  for (const [k, r] of Object.entries(boxes)) {
    const d = ctx.getImageData(Math.round(r.x * 2), Math.round(r.y * 2), Math.max(1, Math.round(r.w * 2)), Math.max(1, Math.round(r.h * 2))).data;
    const L = [];
    for (let i = 0; i < d.length; i += 4) L.push(0.2126 * lin(d[i]) + 0.7152 * lin(d[i + 1]) + 0.0722 * lin(d[i + 2]));
    L.sort((a, c) => a - c);
    const p5 = L[Math.floor(L.length * 0.05)], p95 = L[Math.floor(L.length * 0.95)];
    out[k] = { black: (p5 + 0.05) / 0.05, white: 1.05 / (p95 + 0.05) };
  }
  return out;
}, { shot, boxes });
let okBlack = true, okWhite = true;
for (const [k, v] of Object.entries(res)) {
  const need = k === "title" ? 3 : 4.5;
  const bOk = v.black >= need, wOk = v.white >= need;
  okBlack = okBlack && bOk; okWhite = okWhite && wOk;
  console.log(`${k.padEnd(7)} black ${v.black.toFixed(1)}:1 ${bOk ? "pass" : "FAIL"} · white ${v.white.toFixed(1)}:1 ${wOk ? "pass" : "FAIL"} (needs ${need}:1)`);
}
console.log(okBlack ? "Black ink passes." : okWhite ? "Use white ink: coverPhoto.ink = \"light\"." : "Neither ink passes: choose another photo (its frame follows coverPhoto.subject).");
await b.close();
process.exit(okBlack || okWhite ? 0 : 1);
