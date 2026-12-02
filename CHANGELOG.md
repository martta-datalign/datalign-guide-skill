# Changelog

## 0.1.1, December 2026

- Installer: installing from GitHub copied no kit files, because the package itself sits inside a `node_modules` folder. Fixed.

## 0.1.0, December 2026

First packaged version.
- Skill `datalign-guide-pdf`: process, page types, exhibits and numbers, type, grid, spacing, colour, images and review, merged from the two earlier skills and tested on four guides (Matcha Latte, Peacock, Deep Ocean, Sea Glass).
- Images by guide type: generated illustrations for topic guides, photographs from the user for city guides; the agent judges the type.
- Kit: renderer with automatic page splitting and flowing, key figures on a shared baseline, tables, a three-column framework, line charts, tick lists and callouts; full-bleed photo covers for city guides.
- Tools: `new-guide`, `render` (PDF, page images, contact sheets, fit report, PDF check), `check-pdf`, `cover-contrast`, `palette`, `doctor`.
- Installer for Claude Code, Codex and Cursor, with a sample render to check each computer.
