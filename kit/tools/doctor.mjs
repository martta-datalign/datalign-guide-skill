// node doctor.mjs [--quick]
// Checks that this computer can make Datalign guides and says how to fix anything that fails:
// Node, the kit and its packages, the browser, the fonts, a sample render (skipped with --quick), where the skill is
// installed, and whether Figma is connected. Exits 1 when something required fails; Figma is optional.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const KIT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const HOME = os.homedir();
const INSTALL = "npx github:martta-datalign/datalign-guide-skill";
let failed = false;
const ok = (m) => console.log(`✓ ${m}`);
const bad = (m, fix) => { failed = true; console.log(`✗ ${m}\n  → ${fix}`); };
const note = (m, fix) => console.log(`• ${m}${fix ? `\n  → ${fix}` : ""}`);

let version = "unknown";
try { version = fs.readFileSync(path.join(KIT, "VERSION"), "utf8").trim(); } catch {}
console.log(`Datalign guide kit ${version} in ${KIT}`);

const major = Number(process.versions.node.split(".")[0]);
if (major >= 18) ok(`Node ${process.versions.node}`);
else bad(`Node ${process.versions.node} is too old`, "Install the LTS version from https://nodejs.org, then run the install command again.");

const files = ["v4.css", "kit4.js", "logo.js", "themes.json", "fonts/WorkSans-static-400.ttf", "fonts/WorkSans-static-600.ttf",
  "fonts/WorkSans-static-400i.ttf", "fonts/Bricolage-static-760-opsz54.ttf"];
const missing = files.filter((f) => !fs.existsSync(path.join(KIT, f)));
if (!missing.length) ok("Kit files and fonts");
else bad(`Missing kit files: ${missing.join(", ")}`, `Run: ${INSTALL}`);

let packages = true;
for (const p of ["playwright-core", "pdf-lib"]) {
  if (!fs.existsSync(path.join(KIT, "node_modules", p, "package.json"))) { packages = false; bad(`Package ${p} is not installed`, `Run: ${INSTALL}`); }
}
if (packages) ok("Packages: playwright-core, pdf-lib");

if (packages) {
  const run = spawnSync(process.execPath, ["--input-type=module", "-e",
    `import { launch } from ${JSON.stringify(path.join(KIT, "tools", "browser.mjs"))}; const b = await launch(); console.log(b.version()); await b.close();`], { encoding: "utf8", timeout: 60000 });
  if (run.status === 0) ok(`Browser: Chromium ${run.stdout.trim()}`);
  else bad("The browser doesn't start", `Run: ${INSTALL} (it downloads the browser the kit uses)`);
}

if (!process.argv.includes("--quick") && !failed) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "datalign-guide-check-"));
  const r = spawnSync(process.execPath, [path.join(KIT, "tools", "render.mjs"), path.join(KIT, "examples", "sample", "guide.html"), path.join(tmp, "sample"), "--no-png", "--quiet"], { encoding: "utf8", timeout: 180000 });
  if (r.status === 0 && /✓ PDF check passed/.test(r.stdout)) ok(`Sample guide rendered: ${(r.stdout.match(/PDF: (\d+) pages/) || [])[1] || "?"} pages, fonts embedded as TrueType`);
  else bad("The sample guide didn't render cleanly", `Send this output to the skill's owner:\n${(r.stdout + r.stderr).trim().split("\n").map((l) => `    ${l}`).join("\n")}`);
  fs.rmSync(tmp, { recursive: true, force: true });
}

// Codex reads ~/.agents/skills (OpenAI's current docs) and, in older versions, ~/.codex/skills
const skillIn = (d) => fs.existsSync(path.join(HOME, d, "skills", "datalign-guide-pdf", "SKILL.md"));
const agents = [["Claude Code", ".claude", [".claude"]], ["Codex", ".codex", [".agents", ".codex"]], ["Cursor", ".cursor", [".cursor"]]]
  .filter(([, home, ds]) => fs.existsSync(path.join(HOME, home)) && ds.some(skillIn));
if (agents.length) ok(`Skill installed for: ${agents.map(([n]) => n).join(", ")}`);
else bad("The skill isn't installed for any agent", `Run: ${INSTALL}`);
if (fs.existsSync(path.join(HOME, ".codex")) && skillIn(".codex") && !skillIn(".agents")) {
  note("Current Codex looks for skills in ~/.agents/skills, and the skill is only in ~/.codex/skills", `Run the install command again: ${INSTALL}`);
}

// Topic-guide illustrations come from GPT's image model: Codex's own tool, or Figma (which uses it) when connected; with neither, the agent gives a prompt per picture for ChatGPT
let claudeFigma = false, codexFigma = false;
try { claudeFigma = /"[^"]*figma[^"]*"\s*:\s*\{/i.test(fs.readFileSync(path.join(HOME, ".claude.json"), "utf8")); } catch {}
try { codexFigma = /\[mcp_servers\.[^\]]*figma[^\]]*\]/i.test(fs.readFileSync(path.join(HOME, ".codex", "config.toml"), "utf8")); } catch {}
if (fs.existsSync(path.join(HOME, ".claude"))) {
  if (claudeFigma) ok("Figma is set up for Claude Code (sign in once with /mcp if you haven't)");
  else note("Figma isn't connected for Claude Code: without an image tool, topic guides come with a prompt for every picture instead",
    "With a Figma Full seat, connect it: claude mcp add --transport http figma https://mcp.figma.com/mcp --scope user, then in Claude Code type /mcp, choose figma and sign in.");
}
if (fs.existsSync(path.join(HOME, ".codex"))) {
  ok("Codex makes topic-guide illustrations with GPT's own image tool: no Figma needed");
}

console.log(failed ? "\nSomething needs fixing before the first guide (see ✗ above)." : "\nReady to make guides.");
process.exit(failed ? 1 : 0);
