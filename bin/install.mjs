#!/usr/bin/env node
// Installs or updates the Datalign guide skill.
//   npx github:martta-datalign/datalign-guide-skill               install, or update to the latest version
//   npx github:martta-datalign/datalign-guide-skill --check       only check this computer (nothing is changed)
//   npx github:martta-datalign/datalign-guide-skill --uninstall   remove the skill and the kit
// Options: --agents claude,codex,cursor (default: every agent found on this computer), --yes (don't ask before uninstalling)
//
// What an install does:
//   1. copies the kit (renderer, fonts, tools, sample guide) to ~/.datalign-guide
//   2. installs the kit's two packages there and makes sure its pinned Chromium is available (downloads it once, ~150 MB)
//   3. copies the skill into the skills folders each agent reads: ~/.claude/skills (Claude Code), ~/.agents/skills and
//      ~/.codex/skills (Codex), ~/.cursor/skills (Cursor), and ~/.agents/skills whenever it exists, for other agents
//   4. renders the sample guide to check everything works, and says whether Figma is connected
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import readline from "node:readline/promises";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const HOME = os.homedir();
const KIT = path.join(HOME, ".datalign-guide");
const SKILL = "datalign-guide-pdf";
// Each agent: its home folder (found → installed for it) and the skills folders it reads. OpenAI's current docs put
// Codex's personal skills in ~/.agents/skills; older Codex versions read ~/.codex/skills, so Codex gets both.
const AGENTS = {
  claude: { name: "Claude Code", home: ".claude", dirs: [".claude/skills"] },
  codex: { name: "Codex", home: ".codex", dirs: [".agents/skills", ".codex/skills"] },
  cursor: { name: "Cursor", home: ".cursor", dirs: [".cursor/skills"] },
};
const SHARED = ".agents/skills";   // the shared folder other agents read too: filled whenever it exists
const args = process.argv.slice(2);
const has = (f) => args.includes(f);
const opt = (k) => { const i = args.indexOf(k); return i > -1 ? args[i + 1] : null; };
const version = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8")).version;
const win = process.platform === "win32";
const step = (n, m) => console.log(`\n${n}. ${m}`);
const die = (m) => { console.error(`\n✗ ${m}`); process.exit(1); };
const node = (file, more = [], opts = {}) => spawnSync(process.execPath, [file, ...more], { stdio: "inherit", ...opts });

// ~/.datalign-guide is replaced on every update: never delete anything in it the kit didn't put there
const KIT_ENTRIES = new Set(["VERSION", "config.json", "examples", "fonts", "kit4.js", "logo.js", "node_modules", "package-lock.json",
  "package.json", "shapes.js", "templates", "themes.json", "tools", "v4.css", ".DS_Store"]);
const strangers = () => { try { return fs.readdirSync(KIT).filter((f) => !KIT_ENTRIES.has(f)); } catch { return []; } };
const guardKit = () => {
  const s = strangers();
  if (s.length) die(`${KIT} holds files the kit didn't put there: ${s.join(", ")}. Move them somewhere else (guides belong in your own folders), then run this again.`);
};

const chosen = opt("--agents")
  ? opt("--agents").split(",").map((a) => a.trim().toLowerCase()).filter((a) => AGENTS[a])
  : Object.keys(AGENTS).filter((a) => fs.existsSync(path.join(HOME, AGENTS[a].home)));
const targets = [];
const addTarget = (name, rel) => { const dir = path.join(HOME, rel, SKILL); if (!targets.some((t) => t.dir === dir)) targets.push({ name, dir }); };
(chosen.length ? chosen : ["claude"]).forEach((a) => AGENTS[a].dirs.forEach((d) => addTarget(AGENTS[a].name, d)));
if (!opt("--agents") && fs.existsSync(path.join(HOME, ".agents"))) addTarget("Other agents (shared skills folder)", SHARED);

if (has("--check")) {
  if (!fs.existsSync(path.join(KIT, "tools", "doctor.mjs"))) die("The kit isn't installed yet. Run: npx github:martta-datalign/datalign-guide-skill");
  process.exit(node(path.join(KIT, "tools", "doctor.mjs")).status);
}

if (has("--uninstall")) {
  const all = [...new Set(Object.values(AGENTS).flatMap((a) => a.dirs))].map((d) => ({ dir: path.join(HOME, d, SKILL) })).filter((t) => fs.existsSync(t.dir));
  console.log(`This removes:\n  ${[KIT, ...all.map((t) => t.dir)].join("\n  ")}\nYour guide folders are not touched.`);
  if (!has("--yes")) {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    const a = (await rl.question("Remove them? (y/N) ")).trim().toLowerCase();
    rl.close();
    if (a !== "y" && a !== "yes") { console.log("Nothing removed."); process.exit(0); }
  }
  guardKit();
  fs.rmSync(KIT, { recursive: true, force: true });
  all.forEach((t) => fs.rmSync(t.dir, { recursive: true, force: true }));
  console.log("✓ Removed.");
  process.exit(0);
}

let previous = null;
try { previous = fs.readFileSync(path.join(KIT, "VERSION"), "utf8").trim(); } catch {}
console.log(previous ? `Datalign guide skill: updating ${previous} → ${version}` : `Datalign guide skill: installing ${version}`);

step(1, "Checking Node");
const major = Number(process.versions.node.split(".")[0]);
if (major < 18) die(`Node ${process.versions.node} is too old. Install the LTS version from https://nodejs.org and run this again.`);
console.log(`✓ Node ${process.versions.node}`);

step(2, `Copying the kit to ${KIT}`);
guardKit();
const keep = (() => { try { return fs.readFileSync(path.join(KIT, "config.json"), "utf8"); } catch { return null; } })();
fs.rmSync(KIT, { recursive: true, force: true });
const kitSrc = path.join(ROOT, "kit");
// skip the kit's own node_modules (a maintainer's dev install); match inside the kit only, because an npx install
// itself lives inside a node_modules folder
fs.cpSync(kitSrc, KIT, { recursive: true, filter: (src) => !path.relative(kitSrc, src).split(path.sep).includes("node_modules") });
fs.writeFileSync(path.join(KIT, "VERSION"), `${version}\n`);
if (keep) fs.writeFileSync(path.join(KIT, "config.json"), keep);
console.log("✓ Kit copied");

step(3, "Installing the kit's packages (playwright-core, pdf-lib)");
const npm = spawnSync(win ? "npm.cmd" : "npm", ["install", "--omit=dev", "--no-audit", "--no-fund", "--loglevel=error"], { cwd: KIT, stdio: "inherit", shell: win });
if (npm.status !== 0) die("npm couldn't install the packages. Check the internet connection and run this again.");
console.log("✓ Packages installed");

step(4, "Checking the browser");
const tryLaunch = () => spawnSync(process.execPath, ["--input-type=module", "-e",
  `import { launch } from ${JSON.stringify(path.join(KIT, "tools", "browser.mjs"))}; const b = await launch(); await b.close();`], { encoding: "utf8", timeout: 90000 }).status === 0;
fs.rmSync(path.join(KIT, "config.json"), { force: true });   // prefer the pinned Chromium on every install
if (tryLaunch()) console.log("✓ Chromium is ready");
else {
  console.log("Downloading the Chromium this kit is pinned to (one time, about 150 MB)…");
  node(path.join(KIT, "node_modules", "playwright-core", "cli.js"), ["install", "chromium"]);
  if (tryLaunch()) console.log("✓ Chromium is ready");
  else {
    fs.writeFileSync(path.join(KIT, "config.json"), JSON.stringify({ channel: "chrome" }, null, 2));
    if (tryLaunch()) console.log("• Using this computer's Google Chrome instead. Guides may differ slightly from other computers' renders.");
    else die("No browser could start. Install Google Chrome, or check that this network allows the Chromium download, then run this again.");
  }
}

step(5, "Installing the skill");
for (const t of targets) {
  fs.rmSync(t.dir, { recursive: true, force: true });
  fs.mkdirSync(path.dirname(t.dir), { recursive: true });
  fs.cpSync(path.join(ROOT, "skills", SKILL), t.dir, { recursive: true });
  console.log(`✓ ${t.name}: ${t.dir}`);
}

step(6, "Checking everything works");
const check = node(path.join(KIT, "tools", "doctor.mjs"));

console.log(`
${check.status === 0 ? "✓ Installed" : "Installed, with something to fix above"}: Datalign guide skill ${version}
Start a guide in ${[...new Set(targets.map((t) => t.name))].filter((n) => !n.startsWith("Other")).join(" or ")}: "Make a Datalign guide PDF from this copy", and attach or paste the approved copy.
Update later by running the same command again: npx github:martta-datalign/datalign-guide-skill`);
process.exit(check.status === 0 ? 0 : 1);
