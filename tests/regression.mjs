// npm test            renders every guide in kit/examples and tests/fixtures and compares each page with tests/baseline.json
// npm run test:update writes the current pages as the new baseline (only after checking the new pages are right)
// Needs the kit's packages once: npm install --prefix kit
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const OUT = path.join(ROOT, "tests", "out");
const BASE = path.join(ROOT, "tests", "baseline.json");
const update = process.argv.includes("--update");
// the examples ship with the kit; the fixtures are test guides that stay in the repo (synthetic pictures, placeholder copy)
const guides = (dir) => fs.readdirSync(path.join(ROOT, ...dir)).filter((d) => fs.existsSync(path.join(ROOT, ...dir, d, "guide.html"))).map((d) => [d, path.join(ROOT, ...dir, d, "guide.html")]);
const examples = [...guides(["kit", "examples"]), ...guides(["tests", "fixtures"])];

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const now = {};
for (const [ex, html] of examples) {
  const r = spawnSync(process.execPath, [path.join(ROOT, "kit", "tools", "render.mjs"), html, path.join(OUT, ex), "--no-sheet", "--quiet"], { encoding: "utf8" });
  if (r.status !== 0) { console.log(`✗ ${ex} didn't render cleanly:\n${r.stdout}${r.stderr}`); process.exit(1); }
  fs.readdirSync(OUT).filter((f) => f.startsWith(`${ex}-p`) && f.endsWith(".png")).sort().forEach((f) => {
    now[f] = crypto.createHash("sha256").update(fs.readFileSync(path.join(OUT, f))).digest("hex");
  });
}
if (update) { fs.writeFileSync(BASE, JSON.stringify(now, null, 2) + "\n"); console.log(`✓ Baseline written: ${Object.keys(now).length} pages`); process.exit(0); }
const base = JSON.parse(fs.readFileSync(BASE, "utf8"));
const changed = [...new Set([...Object.keys(base), ...Object.keys(now)])].filter((k) => base[k] !== now[k]);
if (!changed.length) { console.log(`✓ ${Object.keys(now).length} pages match the baseline`); process.exit(0); }
console.log(`✗ ${changed.length} page(s) changed: ${changed.join(", ")}\n  Look at tests/out/. If the new pages are right: npm run test:update`);
process.exit(1);
