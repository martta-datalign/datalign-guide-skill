# Changelog

## 0.11.1, December 2026

- Every company-guide cover sits on the theme's darkest with white type, never on white: `routes` and `quarters` have dark versions.
- Shape families: every shape belongs to one (lines, circles, quarters, solid, squares), and a company guide's cover and openers come from one family, so three-dimensional shapes never mix with flat ones and flat ones keep one style. The kit stops a guide that mixes them.
- Contents: `GUIDE.contentsArticles` lists every article under its chapter without summaries, and `contentsColumns: 2` sets the chapters two to a row, as a copy's own contents may.
- Exhibits take `sub`, the copy's second line under the caption. A framework (`columns`) can have two columns, and its items a gray `sub` line and a plain paragraph (`txt`) in place of dashes; a column without a label or title draws none.
- Test guides: one company guide that follows the rules, and catalogue tests for the kit that draw every shape once.

## 0.11.0, December 2026

- Company guides are for the employees of one company that is listed or about to list and grants them equity (stock options, RSUs). Their cover and chapter openers carry geometric shapes the kit draws from the theme, never photographs or generated illustrations, and the agent asks the user for no pictures. A copy written for one company's people that doesn't fit asks which kind of guide it is.
- New `kit/shapes.js`: four cover types (`routes`, `steps`, `circles`, `quarters`, each with its ground) and seventeen opener types, chosen by the design team, drawn at the size the page leaves. `GUIDE.coverShapes`, `GUIDE.coverAwards` (the copy's awards with their laurels at the cover's foot) and each part's `art4: { shape }`.
- The skill's rules for shapes: choose by the chapter, one type per chapter; one object centred or symmetrical, or a field that breathes; only the theme's colours, never the company's brand; built from general geometric techniques, never from a particular artwork.
- `palette.mjs` writes the theme's five stops, light to dark, into `theme.css` (`--s0` … `--s4`), and whether they change hue.
- The kit checks a company guide: a photograph or illustration, a cover without `coverShapes`, an opener without a shape or an unknown shape name stops the render.
- City guides keep the user's photographs; the photo-framing test guide is now a city guide. A new test guide renders every shape.

## 0.10.1, December 2026

- More space after a figure's caption: an exhibit that ends on a figure's caption, with no note after it, keeps 64 pt from the caption to the next text (48 pt before), so the caption no longer reads as the first line of the explanation below it.

## 0.10.0, December 2026

- Photographs are framed around their main subject. Every photo in a city or company guide marks its subject (`subject`: a box on the photo), and the kit moves the photo so the subject sits in the middle of what the reader sees: an opener's band, or on the cover the photo below the cover's words. The render stops when a photo has no subject, when the frame would cut it, or when a cover's subject reaches up behind the words.
- Datalign's awards keep their laurel branches on both sides: a new `awards` block draws them from Datalign's own badge, in the page's ink, with the award's name and the copy's lines centred between them, two to a row.
- New guides wait for the photos to be framed before they render (`K.framed` in the starter page).
- The regression test also renders test guides in `tests/fixtures` (synthetic pictures and placeholder copy, not shipped): the first checks the photo framing and the awards.

## 0.9.0, December 2026

- Company and city guides ask for the user's photographs in the agent's first message, with the kind of guide it judged and why, and nothing is generated or placed before the user answers. A copy written for one company's people anywhere (title, cover, introduction or a chapter) is a company guide; when the agent isn't sure, it asks for photographs.
- A city or company guide shows generated illustrations only when the user has no photographs and says yes to them (`GUIDE.generatedOK`, their words and the date); then every picture is an illustration, never a mix and never a photo-like picture.
- The kit checks it: every guide declares its kind (`GUIDE.kind`: topic, city or company), and the render stops when a city or company guide shows a picture without the user's source (`credit`) or a generated cover, unless the user said yes to illustrations.
- The QR code on the back cover gets a line of call to action right below it, in plain text, never a button: "Scan to get matched with an advisor.", or the copy's own wording (`qrCaption`). Code and line are one link and move together.

## 0.8.1, December 2026

- Codex: the installer also puts the skill in `~/.agents/skills`, the folder OpenAI's current docs give for personal skills, and keeps `~/.codex/skills` for older versions. Other agents that read `~/.agents/skills` find it there too. The install check says when the skill is only in the old folder.

## 0.8.0, December 2026

- Illustrations: every picture comes from GPT's image model, for every user: GPT's own tool in Codex, Figma (which uses GPT's model), or a prompt per picture to make in ChatGPT. The skill and the README no longer suggest any other image tool.
- Page references work anywhere in the copy: `[[page:id]]` in sources, captions, figures, tables and the disclosures as well as in paragraphs, and `[[last:id]]` for an article's last page (a range the copy cites). A reference the kit can't place stops the render instead of printing "?".
- Disclosures longer than a page run on overleaf between paragraphs, under the same heading: one item holds the whole text.
- Question pages in every article: a question headline gets its own page when the article doesn't fit one page and the answer then does, in the content's own order (`body`) too. When the answer doesn't fit one page either, the article flows from its headline instead of taking a question page and two more.
- A source note never sits alone on a page, in any article.
- A `button` block for the one filled button in an article, with the copy's own address; two filled buttons on one page stop the render.
- Front matter (before the first chapter) carries the Datalign logo in its running head.
- Figures stacked in rows (`cols` below the number of figures) sit 24 pt apart.
- The back cover's headline follows the question-page rule: Bricolage up to six words, Work Sans Semibold when longer.
- Page ranges and page references use only the final layout's pages.
- A new example, `examples/layout`, checked by the regression test: front matter, figures in rows, an article that runs on, page references, the button, disclosures that run on and a long back-cover headline.

## 0.7.1, December 2026

- Bylines: a `byline` block for who made and who reviewed the guide, side by side, with the name at the body size (it is not a figure), the photo the copy supplies of the person in a 40 pt circle, and the Datalign mark for a team. The skill allows that one photo of a real person, and asks for the original when the copy's is small.

## 0.7.0, December 2026

- Charts: when the copy shows a section as a chart, the guide keeps a chart, redrawn in the house style, unless the chart is unsound (a colour key, a pie or 3D, bars that don't start at zero or two axes, one bar for one number, more than one accent or three series, or values that disagree with the copy). When the copy shows no chart, the agent judges the plainest form from the ladder, which now includes bars, stacked bars and grouped bars. The hand-off lists every exhibit whose form differs from the copy's, with the reason.
- Three new chart blocks: `bars` (one per amount, with an optional track for a share of a whole), `stack` (stacked bars on one scale, parts named on the bar, a part that is gone as a dashed outline, the total at the right rail) and `gbars` (grouped bars, horizontal: each series' bar named and valued). Their proportions, chosen by the design team: bars 15 pt thick and 40 pt apart, stacked bars 23 pt and 64 pt apart, grouped bars 10 pt, 6 pt apart, 56 pt between groups; bars start 24 pt past the longest label. Every bar and part is named in words, so no colour key is needed; the accent marks the one subject the text is about. Every chart is drawn from the number given with each printed value, and the render stops if a value or a stacked total disagrees with its numbers.
- Meeting checklists: `page: true` on a checklist sets it in the checklist size (13 / 18 pt) and keeps it whole. A checklist the reader takes to a meeting stays on one page with its headline and lead whenever it fits, so it prints as one sheet; otherwise the whole list moves overleaf together.
- The skill holds only rules for every guide or a kind of guide: the High Net Worth reference file is removed.
- `kit/examples/charts`: a worked example of every chart and the meeting checklist, rendered by `npm test`.

## 0.6.0, December 2026

- Versions: every PDF handed to anyone is a numbered release, `render.mjs <guide.html> --release "<what changed>"`. It goes to `out/v<N>/`, carries its version, date, kit version and note in the PDF's title and subject, and is listed in `out/VERSIONS.md`. A release that fails a check is deleted and not recorded; earlier versions are never touched. Proofs go to `out/proof/`. The hand-off starts with the version and what changed.
- QR code: the agent asks every time whether the back cover should carry the QR code to the Datalign form. `qr: true` on the back page draws that fixed code as vector squares, 90 pt, in the colour of what it sits beside (the button, or the footer in the corner) when that reaches 4.5:1 on the page, else in the headline's colour: no new colour on the page, and always readable by a camera. It sits beside the button, or in the bottom corner when the text leaves no room; the render fails rather than letting it touch the text.

## 0.5.0, December 2026

- Links: every link in the text is underlined (body copy, notes, sources, disclosures, page cross-references). Contents entries, "In this chapter" rows and buttons stay without an underline.
- Company guides: a guide for one company's employees looks like a city guide, set in the city where they work (a company headquartered in Seattle gets Seattle), with real photographs from the user. The photographs show the city, never the company's offices, logo or products. The agent judges the kind of guide itself and asks only when a company has no clear home city.
- Themes: the agent recommends three to five themes chosen for the guide's subject, reader and pictures, the best first, each with its reason, instead of a fixed list. `theme-palettes.md` gains what each theme reads as, what it fits, and which three fail the kit's contrast checks (never offered).

## 0.4.0, December 2026

Topic-guide illustrations: the agent finds the image tool itself and asks only when it finds none.
- It checks, in order, for GPT's own image tool (Codex or ChatGPT), then a connected Figma, uses the first it finds and says which.
- With none connected, it asks what the user has. With no image tool at all, it no longer suggests installing one: it writes a prompt for every picture (where it goes, the brief, the prompt, the shape, the file name to save) to `images/prompts.md` and in its reply, renders the proof without pictures meanwhile, and reviews each picture before placing it.
- Figma: one team with a Full seat is used without asking; with several, the agent asks which.
- README and `doctor`: an image tool is optional; without one, topic guides come with prompts.

## 0.3.0, December 2026

Slots for copy the kit couldn't hold before, found on a test guide:
- Contents: `contentsTitle` and `contentsLead`; a topic's `summary` lists every article with its summary under its chapter.
- Cover: `coverMeta`, the copy's edition or date line, upper right opposite the logo.
- Body block `note`: a note under the paragraph it qualifies, never on a different page from it.
- Page cross-references `[[page:<id>]]` become the article's real page, linked.
- Titles never break a hyphenated compound at its hyphen (the cover had "up-" / "and-comers").

## 0.2.0, December 2026

- Topic-guide illustrations come only from GPT's image model: GPT's own tool in Codex or ChatGPT, otherwise Figma (which uses GPT's model), and ready-to-paste ChatGPT prompts only when neither works. Other models' own pictures were far worse.
- Reference images (`references/images.md`): three style references for prompts, three rejected images with the reason each was rejected, and five page proofs of a correct cover, opener, article, "Take action" list and back cover.
- Sample guide: a real cover illustration, and the opener's flat top now fades into the page as the rules say.
- README: "Connect Figma" is now "Illustrations for topic guides".

## 0.1.1, December 2026

- Installer: installing from GitHub copied no kit files, because the package itself sits inside a `node_modules` folder. Fixed.

## 0.1.0, December 2026

First packaged version.
- Skill `datalign-guide-pdf`: process, page types, exhibits and numbers, type, grid, spacing, colour, images and review, merged from the two earlier skills and tested on four guides (Matcha Latte, Peacock, Deep Ocean, Sea Glass).
- Images by guide type: generated illustrations for topic guides, photographs from the user for city guides; the agent judges the type.
- Kit: renderer with automatic page splitting and flowing, key figures on a shared baseline, tables, a three-column framework, line charts, tick lists and callouts; full-bleed photo covers for city guides.
- Tools: `new-guide`, `render` (PDF, page images, contact sheets, fit report, PDF check), `check-pdf`, `cover-contrast`, `palette`, `doctor`.
- Installer for Claude Code, Codex and Cursor, with a sample render to check each computer.
