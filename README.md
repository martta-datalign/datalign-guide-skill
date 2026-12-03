# Datalign guide skill

Turns the approved copy of a Datalign guide into a print-ready PDF in the Datalign publication style. It works in **Claude Code** (the desktop app's Code tab or the terminal) and **Codex**, and in Cursor.

## Install

You need, once per computer:
- **Node.js 18 or later.** Check with `node -v` in Terminal; if it's missing, install the LTS version from https://nodejs.org.

Then, in Terminal:

```
npx github:martta-datalign/datalign-guide-skill
```

The installer:
1. copies the kit (renderer, fonts, tools) to `~/.datalign-guide`;
2. installs its two packages and the browser it renders with (one download, about 150 MB, the first time);
3. installs the skill for every agent it finds on your computer (`~/.claude/skills`, `~/.codex/skills`, `~/.cursor/skills`);
4. renders a sample guide to check everything works, and tells you whether Figma is connected.

### Illustrations for topic guides

Topic guides use generated illustrations, always from GPT's image model:
- **Codex** makes them with GPT's own image tool. Nothing to set up.
- **Claude Code** generates them in **Figma** (Figma's image generation uses GPT's model), in a new draft file on your Figma team, using that team's AI credits. Connect Figma once:
  1. In Terminal: `claude mcp add --transport http figma https://mcp.figma.com/mcp --scope user`
  2. In Claude Code, type `/mcp`, choose **figma** and sign in.
- **No Figma account?** Install **Pencil** (pen.dev) instead: it needs Node 22.19 or later. Run `npm install -g @pen.dev/cli`, turn on your agent in Pencil's Settings → MCP, then restart the agent.

If none of these works, the agent gives you ready-to-paste prompts for ChatGPT.

City guides use photographs you provide, so they don't need Figma.

## Make a guide

Open Claude Code or Codex in the folder where you keep your guides and say:

> Make a Datalign guide PDF from this copy

and attach or paste the approved copy (Word, PDF or text). For a city guide, have the photographs ready: the agent asks for them. It returns the PDF, the lines it had to propose (they need approval), and where every picture came from.

## Update, check, remove

| | Command |
|---|---|
| Update to the latest version | `npx github:martta-datalign/datalign-guide-skill` (the same command) |
| Check this computer | `npx github:martta-datalign/datalign-guide-skill --check` |
| Remove the skill and the kit | `npx github:martta-datalign/datalign-guide-skill --uninstall` |

Your guide folders are never touched. Each guide keeps a copy of the kit it was made with (`_kit/`), so updating doesn't change guides you've already made.

## Troubleshooting

| Problem | Fix |
|---|---|
| `npx` says the repository isn't found | Check the command: `npx github:martta-datalign/datalign-guide-skill` |
| "The browser didn't start" | Run the install command again. On a network that blocks the browser download, install Google Chrome: the installer falls back to it |
| The agent doesn't seem to know the skill | Start a new Claude Code or Codex session after installing |
| Anything else | Run the `--check` command and send its output to the skill's owner |

## For maintainers

```
skills/datalign-guide-pdf/   SKILL.md and references/ (kit.md documents the content file and commands; images.md indexes the reference pictures in images/)
kit/                         renderer (v4.css, kit4.js, logo.js), fonts and their OFL licences, themes.json, tools/, templates/, examples/sample
bin/install.mjs              the npx installer
tests/regression.mjs         renders the sample guide and compares every page with tests/baseline.json
```

Release a change:
1. Edit the skill or the kit. For any kit change, run `npm install --prefix kit` once, then `npm test`. A failing page means the change moved something: look at `tests/out/`, and if the new pages are right, run `npm run test:update` and commit the new baseline with the change.
2. Add a line to `CHANGELOG.md` and raise `version` in `package.json` (0.1.0 → 0.1.1 for fixes, 0.2.0 for new features or rule changes).
3. Commit and push to `main`. Everyone gets it the next time they run the install command.

Pinned versions: Playwright core 1.59.1 (with its Chromium) and pdf-lib 1.17.1. Change them together with a full regression run: a new Chromium can move line breaks.
