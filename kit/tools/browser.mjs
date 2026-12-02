// Starts the browser every kit tool uses: Playwright's own Chromium at the pinned version, so a guide renders the same on
// every computer. The installer records a fallback (the computer's Chrome) in config.json only when that Chromium can't run.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

export const KIT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

export function config() {
  try { return JSON.parse(fs.readFileSync(path.join(KIT, "config.json"), "utf8")); } catch { return {}; }
}

export async function launch() {
  const c = config();
  try {
    return await chromium.launch(c.channel ? { channel: c.channel } : {});
  } catch (e) {
    const first = String(e.message || e).split("\n")[0];
    throw new Error(`The browser didn't start (${first}). Run the install command again: npx github:martta-datalign/datalign-guide-skill`);
  }
}
