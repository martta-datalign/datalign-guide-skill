// node new-guide.mjs <folder> --theme "<Theme name>" [--title "<Guide title>"] [--force]
// Makes a guide folder:
//   guide.html     the page the renderer opens
//   content.js     a starter to fill with the approved copy
//   theme.css      the theme's colour roles, worked out and contrast-checked by palette.mjs
//   images/        cover and chapter-opener pictures
//   out/           renders
//   _kit/          a snapshot of the renderer and fonts, so this guide keeps rendering the same after the kit is updated
// Themes: the 20 in themes.json (the Datalign Publications palettes in Figma).
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const KIT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const args = process.argv.slice(2);
const opt = (k) => { const i = args.indexOf(k); return i > -1 ? args[i + 1] : null; };
const folder = args.find((a, i) => !a.startsWith("--") && !["--theme", "--title"].includes(args[i - 1]));
const themes = JSON.parse(fs.readFileSync(path.join(KIT, "themes.json"), "utf8"));
const themeName = Object.keys(themes).find((t) => t.toLowerCase() === String(opt("--theme") || "").toLowerCase());
if (!folder || !themeName) {
  console.error(`Usage: node new-guide.mjs <folder> --theme "<Theme name>" [--title "<Guide title>"] [--force]\nThemes: ${Object.keys(themes).join(", ")}`);
  process.exit(2);
}
const dir = path.resolve(folder);
if (fs.existsSync(dir) && fs.readdirSync(dir).length && !args.includes("--force")) {
  console.error(`${dir} already has files in it. Choose a new folder, or add --force to write the kit files into it anyway.`);
  process.exit(1);
}
const title = opt("--title") || path.basename(dir);
fs.mkdirSync(path.join(dir, "images"), { recursive: true });
fs.mkdirSync(path.join(dir, "out"), { recursive: true });

// the renderer snapshot
const snap = path.join(dir, "_kit");
fs.rmSync(snap, { recursive: true, force: true });
fs.mkdirSync(snap, { recursive: true });
for (const f of ["v4.css", "kit4.js", "logo.js", "shapes.js"]) fs.copyFileSync(path.join(KIT, f), path.join(snap, f));
fs.cpSync(path.join(KIT, "fonts"), path.join(snap, "fonts"), { recursive: true });
let version = "unknown";
try { version = fs.readFileSync(path.join(KIT, "VERSION"), "utf8").trim(); } catch {}
fs.writeFileSync(path.join(snap, "VERSION"), `${version}\n`);

// the theme, checked: palette.mjs refuses to write it when a colour pair fails contrast
fs.rmSync(path.join(dir, "theme.css"), { force: true });
const pal = spawnSync(process.execPath, [path.join(KIT, "tools", "palette.mjs"), themeName, ...themes[themeName], "--out", path.join(dir, "theme.css")], { encoding: "utf8" });
process.stdout.write(pal.stdout || "");
if (!fs.existsSync(path.join(dir, "theme.css"))) {
  console.error(`✗ ${themeName} failed a contrast check, so no theme.css was written. Choose another theme.`);
  process.exit(1);
}

// starter files (never overwrite content the user already has)
const fill = (s) => s.replaceAll("{{TITLE}}", title.replace(/[<>&"]/g, ""));
const tpl = path.join(KIT, "templates", "starter");
fs.writeFileSync(path.join(dir, "guide.html"), fill(fs.readFileSync(path.join(tpl, "guide.html"), "utf8")));
if (!fs.existsSync(path.join(dir, "content.js"))) fs.writeFileSync(path.join(dir, "content.js"), fill(fs.readFileSync(path.join(tpl, "content.js"), "utf8")));

console.log(`✓ Guide folder ready: ${dir}
  theme ${themeName}, kit ${version}
Next: fill content.js, put pictures in images/, then render:
  node "${path.join(KIT, "tools", "render.mjs")}" "${path.join(dir, "guide.html")}" "${path.join(dir, "out", "guide")}"`);
