# Datalign guide skill

Datalign's tool for turning the approved copy of a guide into a print-ready PDF in the Datalign publication style. Every guide gets the same cover, contents, chapter openers with illustrations, article pages, tables and disclosures, so all our guides read as one series.

It runs inside an AI agent on your computer: **Claude Code** (the Code tab in the Claude desktop app, or the terminal), **Codex** or **Cursor**. You give it the copy; it lays out the pages, renders the PDF, checks every page and hands back the file.

**It never rewrites your copy.** The words go into the PDF exactly as approved. When a slot has no copy (a missing heading, for example), the agent proposes a line, marks it, and lists it for approval.

## What you need

| | |
|---|---|
| A Mac | Windows should work (use PowerShell instead of Terminal), but it hasn't been tested yet |
| Node.js 18 or later | Check in Terminal with `node -v`. If it's missing or older, install the LTS version from [nodejs.org](https://nodejs.org) |
| Claude Code, Codex or Cursor | Installed and signed in |
| An image tool, for topic guides (optional) | Codex or Figma (with a Full seat): both draw with GPT's image model, which every illustration uses. Without either, you get a prompt for every picture to make in ChatGPT. See [Illustrations](#illustrations-for-topic-guides) |

## Install

Once per computer; it takes about five minutes.

1. Open Terminal (on a Mac: press ⌘ Space, type `Terminal`, press Return).
2. Paste this command and press Return:

   ```
   npx github:martta-datalign/datalign-guide-skill
   ```

   The address in the command is where the skill is published on GitHub. It is the same for everyone at Datalign. If Terminal asks `Ok to proceed?`, type `y` and press Return.
3. Wait for **Installed: Datalign guide skill**. The first install downloads the browser the kit renders with (about 150 MB).
4. Start a new Claude Code or Codex session so it picks up the skill.

The installer:
1. copies the kit (renderer, fonts, tools) to `~/.datalign-guide`;
2. installs its two packages and the browser it renders with;
3. installs the skill for every agent it finds on your computer: `~/.claude/skills` for Claude Code, `~/.agents/skills` and `~/.codex/skills` for Codex, `~/.cursor/skills` for Cursor;
4. renders a sample guide to check that everything works, and tells you whether Figma is connected.

### Illustrations for topic guides

Topic guides (retirement, pensions, financial wellness, …) get generated illustrations, always from GPT's image model: we recommend it to everyone, because the guides' illustration style was tuned on it. The agent looks for a way to reach it on your computer and uses the first one it finds:
1. **Codex**: GPT's own image tool. Nothing to set up.
2. **Figma**, connected to your agent. Its image generation uses GPT's model. The agent creates a new draft file on a Figma team where you have a Full seat, and the pictures use that team's AI credits (a View seat can't create files, and a free plan can't use the GPT image models). To connect it to Claude Code:
   1. In Terminal: `claude mcp add --transport http figma https://mcp.figma.com/mcp --scope user`
   2. In Claude Code, type `/mcp`, choose **figma** and sign in.

If it finds neither, it asks whether you have Figma. Without it, there's nothing to install: the agent gives you a ready-to-paste prompt for every picture, also saved in `images/prompts.md` in the guide folder. Make the pictures in ChatGPT (GPT's image model again), send them back, and the agent checks and places them.

City guides use photographs you provide, so they don't need any of this. Company guides don't either: a company guide is written for the employees of one company that is listed or about to list and grants them stock options or RSUs, and its cover and chapter openers carry geometric shapes the kit draws from the guide's theme. They never show the company: no logo, products, offices or brand colours.

## Make a guide

1. **Have the approved copy ready:** Word, PDF or text. For a city guide, also have the photographs ready and know where each one comes from (your own, commissioned, or licensed from a library such as Unsplash or Adobe Stock). Never use photos from Pinterest, Google Images or other websites.
2. **Open Claude Code or Codex and say:**

   > Make a Datalign guide PDF from this copy

   and attach or paste the copy.
3. **Answer its questions.** The agent asks:
   - which theme to use, unless you named one. It recommends three to five that suit the guide's subject and readers, says why for each, and links all 20 in [theme-palettes.md](skills/datalign-guide-pdf/references/theme-palettes.md);
   - whether the back cover should carry the QR code to the Datalign form (with the line "Scan to get matched with an advisor." right below it);
   - where to keep the guide's folder (it suggests `Documents/Datalign guides/<guide name>`);
   - for a city guide, the photographs, in its first message. It makes no picture before you answer. If you have no photographs, it asks whether illustrations made with GPT's image model are fine instead, and only makes them after your yes;
   - for a company guide, nothing about pictures: it proposes a shape for the cover and each chapter opener, which you can change;
   - for a topic guide, only when it can't find an image tool: which one you have. With Figma, it also asks which team to use when you have Full seats on several.

   It decides for itself whether the copy is a city guide, a company guide or a topic guide, and tells you which and why in its first message, so you can correct it before any picture is made. When it isn't sure whether the copy is written for one city's people, it treats it as a city guide and asks for photographs; when it isn't sure about a company guide, it asks.
4. **Get the results.** The agent lays out the pages, renders the PDF, reviews every page and fixes what it finds. It then hands back:
   - the PDF as a numbered version, for example `out/v3/<guide>-v3.pdf`, and what changed since the version before. Every version is kept, and `out/VERSIONS.md` lists them all with their dates. Each PDF is under 10 MB so it can be emailed, with the fonts embedded for print;
   - an image of every page, in the same folder;
   - the lines it had to propose, which need approval;
   - where every picture came from, or the prompts for the pictures still to make;
   - anything the copy was missing, such as back-cover text or contact details.
5. **Ask for changes in plain words**, for example "use the Peacock theme instead" or "try a different picture for chapter 2".

### Before the guide goes out

- Send the PDF through compliance review as usual, and approve or replace every proposed line.
- Check the list of pictures: every photograph needs a source you're allowed to use, and it is credited on the disclosures page.

## Update, check, remove

| | Command |
|---|---|
| Update to the latest version | `npx github:martta-datalign/datalign-guide-skill` (the install command again) |
| Check this computer | `npx github:martta-datalign/datalign-guide-skill --check` |
| Remove the skill and the kit | `npx github:martta-datalign/datalign-guide-skill --uninstall` |

Run the update now and then: new versions bring fixes and new rules ([CHANGELOG.md](CHANGELOG.md) lists them). Your guide folders are never touched. Each guide keeps a copy of the kit it was made with (`_kit/`), so updating doesn't change guides you've already made.

## Troubleshooting

| Problem | Fix |
|---|---|
| `npx: command not found` | Node.js isn't installed. Install it from [nodejs.org](https://nodejs.org), then open a new Terminal window and run the command again |
| `npx` says the repository isn't found | Check the command is exactly `npx github:martta-datalign/datalign-guide-skill` |
| "The browser didn't start" | Run the install command again. On a network that blocks the browser download, install Google Chrome: the installer falls back to it |
| The agent doesn't seem to know the skill | Start a new Claude Code or Codex session after installing |
| No illustrations, only prompts | The agent found no image tool. Make the pictures in ChatGPT from the prompts in `images/prompts.md`, or connect Figma (see [Illustrations](#illustrations-for-topic-guides)) and start a new session |
| Figma refuses to generate images | Choose a Figma team where you have a Full seat and AI credits |
| Anything else | Run the `--check` command and send its output to the design team, who maintain the skill |

## For maintainers

```
skills/datalign-guide-pdf/   SKILL.md and references/ (kit.md documents the content file and commands; images.md indexes the reference pictures in images/)
kit/                         renderer (v4.css, kit4.js, logo.js), fonts and their OFL licences, themes.json, tools/, templates/, examples/sample
bin/install.mjs              the npx installer
tests/regression.mjs         renders the sample guide and compares every page with tests/baseline.json
```

Release a change:
1. Edit the skill or the kit. For any kit change, run `npm install --prefix kit` once, then `npm test`. A failing page means the change moved something: look at `tests/out/`, and if the new pages are right, run `npm run test:update` and commit the new baseline with the change.
2. Add a line to `CHANGELOG.md` and raise `version` in `package.json` (0.3.0 → 0.3.1 for fixes, 0.4.0 for new features or rule changes). Always raise it: the installer shows it ("updating 0.2.0 → 0.3.0") and every new guide records it in `_kit/VERSION`, so anyone can tell which version made a guide.
3. Commit and push to `main`. Everyone gets the change the next time they run the install command.

Pinned versions: Playwright core 1.59.1 (with its Chromium) and pdf-lib 1.17.1. Change them together with a full regression run: a new Chromium can move line breaks.
