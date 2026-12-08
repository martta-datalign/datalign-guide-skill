# The guide kit: commands and the content file

The kit turns a guide's content file into a PDF: HTML pages printed by a pinned Chromium, with the Datalign fonts embedded. The installer puts it in `~/.datalign-guide` (on Windows `%USERPROFILE%\.datalign-guide`). Every command below is `node ~/.datalign-guide/tools/<tool>.mjs`.

## The loop, every guide

1. **First guide on this computer, or any command fails:** run `doctor.mjs`. If a line shows ✗, follow its → fix. If the fix is "run the install command", ask the user to run `npx github:martta-datalign/datalign-guide-skill` in a terminal; never install packages or browsers yourself.
2. **Make the folder:** `new-guide.mjs "<folder>" --theme "<Theme>" --title "<Guide title>"`. Put it where the user keeps their work (ask once; suggest `~/Documents/Datalign guides/<guide name>`), never inside `~/.datalign-guide`, which the next update replaces.
3. **Write `content.js`** from the approved copy (format below). Put pictures in `images/`.
4. **Render a proof:** `render.mjs "<folder>/guide.html" "<folder>/out/proof/proof"`. Proofs are for you: they are overwritten every time and never handed over.
5. **Read the result.** The render prints every page's room ("OVER by" = content runs off the page) and the PDF check. Look at `out/proof/proof-sheet-1.png` (thumbnails) and every `-pNN.png` (page size), as the skill's Review section says.
6. **Fix and render again** until there is no OVER, no ✗ and the review is clean. Never shrink type or spacing to fit: the kit already splits and flows articles by the skill's render-and-fit rules.
7. **Release it:** `render.mjs "<folder>/guide.html" --release "<what changed>"`. It renders the whole guide to `out/v<N>/<folder name>-v<N>.pdf` (N = one more than the highest version in `out/`), writes the version, date, kit version and note into the PDF's title and subject, and adds a row to `out/VERSIONS.md`. If any check fails, the release is deleted and not recorded. Never edit `VERSIONS.md` by hand, and never overwrite or delete a version.
8. **Hand off** the version ("v3") and what changed since the previous one, the PDF (`out/v<N>/…-v<N>.pdf`), the proposed lines (`GUIDE.PROPOSED`), where every picture came from, and the guide type you judged (skill, step 3).

## Commands

| Command | What it does | Exits 1 when |
|---|---|---|
| `doctor.mjs [--quick]` | Checks Node, kit files, packages, browser, fonts, a sample render, the skill's install, Figma | something required fails |
| `new-guide.mjs <folder> --theme "<Theme>" [--title "…"] [--force]` | Makes a guide folder: `guide.html`, `content.js` starter, `theme.css` (contrast-checked), `images/`, `out/`, `_kit/` | the folder isn't empty, or the theme fails a contrast check |
| `render.mjs <guide.html> <outPrefix> [--pages 1,2] [--no-png] [--no-sheet] [--quiet]` | A proof: writes the PDF, one PNG per page, contact sheets; prints room per page and the PDF check |
| `render.mjs <guide.html> --release "<what changed>"` | A numbered version for the user: `out/v<N>/`, recorded in the PDF and in `out/VERSIONS.md` | a page overflows, a file is missing, a script errors, or the PDF check fails |
| `check-pdf.mjs <file.pdf>` | Fonts embedded and not Type 3; size under 10 MB | a check fails |
| `cover-contrast.mjs <guide.html>` | City or company guide photo cover: contrast of black and white type against the photo behind each line | neither ink passes |
| `palette.mjs "<Theme>" <5 stops> [--out theme.css]` | Works out a theme's colour roles and checks every pair, and writes the five stops light to dark for the shapes (new-guide runs it for you) | — (prints FAIL and writes nothing) |

Themes: the 20 names in `references/theme-palettes.md` (case doesn't matter).

## content.js

`content.js` defines `GUIDE`. Copy goes in exactly as approved; HTML is allowed inside strings (`<b>`, `<br>`, `<sup>1</sup>`, links). Mark every line you wrote yourself with `// PROPOSED: <why>` and list it in `GUIDE.PROPOSED`.

A page the copy cites ("under the payoff assumptions on page 5") is written `[[page:<id>]]` anywhere in the copy (a paragraph, note, caption, figure, table, source or the disclosures): the kit puts in that page's real number, linked. `[[last:<id>]]` is an article's last page, for a range the copy cites ("pages [[page:gifts]]–[[last:gifts]]"). The id is an article's, a statement page's, `contents`, `disclosures`, `back`, or `part<n>` for a chapter opener; a reference the kit can't place stops the render. The copy's number belonged to its own layout; say in the hand-off which number changed. Titles never break a hyphenated compound ("up-and-comers") at its hyphen: the kit keeps it on one line.

### GUIDE

| Field | Meaning |
|---|---|
| `kind` | `"topic"`, `"city"` or `"company"`: the kind of guide you judged (skill, Process step 3). Required: the render stops without it |
| `series`, `title`, `coverTitle`, `subtitle` | Cover label, guide name, cover title, cover lead |
| `ctaLabel`, `ctaUrl` | Cover button, only when the copy has one |
| `coverArt4`, `coverArtEdge: "hard"` | Topic guide: illustration below the dark cover, starting 64 px under the words, clean top edge |
| `coverPhoto: { src, subject, ink, credit }` | City guide: the user's full-bleed photo; `subject` is its main subject's box, `[left, top, right, bottom]` as fractions of the photo's width and height, and the kit frames the photo around it below the cover's words (required); `ink: "light"` for white type on a deep sky; `credit` is its source as the user gave it ("Photographer / Unsplash"), required. Run `cover-contrast.mjs` |
| `coverShapes` | Company guide: the cover's shapes, one of `routes`, `circles`, `quarters`, `steps` (skill, Images: "Shapes (company guides)"), on the theme's darkest. Required in a company guide, which takes no photograph or illustration. The cover and every opener come from one family (lines, circles, quarters, solid, squares; `kit/shapes.js` lists them) |
| `coverAwards: [{ title, lines }]` | Company guide: the copy's awards on the cover's foot, each between its laurels |
| `generatedOK` | City guide: the user's words agreeing to generated illustrations, with the date. Only after they said yes (skill, Process step 3); then every picture is an illustration, with the topic guide's cover (`coverArt4`) |
| `coverMeta` | The copy's edition or date line ("U.S. edition / December 2026"), upper right on the cover, opposite the logo |
| `openerArtFade: true` | Fade opener pictures into the field; only for art briefed with a flat field-coloured top |
| `contentsTitle`, `contentsLead` | The contents page's own heading ("Table of contents") and introduction, when the copy has them |
| `contentsArticles`, `contentsColumns: 2` | The copy's contents lists every article under its chapter even without summaries; and sets the chapters side by side, two to a row |
| `exhibitTop` | Points from the page top where an article's first exhibit starts (default 320; 0 = off). Change only for a gap that looks like a mistake |
| `parts: [{ n, title, label?, desc?, lead?, art4? }]` | Chapters. `label` replaces "Part n" ("Step 1"); `desc` shows on Contents and the opener; `lead` overrides it on the opener; `art4: { src, pos?, subject?, credit? }` is the opener picture: `pos` (a CSS object-position) places an illustration; in a city guide it is the user's photo, framed around its `subject` (as on the cover), and `subject` and `credit` are required. `art4: { shape }` is a company guide's opener shape, one of `fit`, `steps`, `stepRoute`, `rising`, `turn`, `fourWays`, `oneIntoMany`, `arcTiles`, `ripples`, `circlesInSquares`, `blocks`, `dots`, `cornerSquares`, `clock`, `waves`, `fan`, `twoCorners`; required on every opener of a company guide. A part with no `opener` in the sequence is still listed on Contents |
| `PROPOSED: [ … ]` | Every line you wrote, for the hand-off |

### GUIDE.sequence, in reading order

| Item | Page |
|---|---|
| `{ type: "cover" }`, `{ type: "contents" }` | Cover; contents with page ranges worked out from the final pages |
| `{ type: "opener", part: n }` | Chapter opener |
| `{ type: "topic", id, part?, headline, summary?, body: [ … ] }` | An article. `id` is unique (letters, digits, hyphens); `part` sets the running head; leave `part` out for front matter (its running head is the logo alone). A headline that asks a question gets its own page when the article doesn't fit one page and the answer then does: the kit decides, never set it by hand. `summary`: the article's one-line description when the copy's contents gives one; then the contents lists every article, with its summary, under its chapter |
| `{ type: "statement", id, part?, text, by? }` | Question or statement page, 20 words or fewer; `by` is the attribution |
| `{ type: "disclosures", title, paras: [ … ] }` | Disclosures, white on the theme's darkest colour. One item for the whole text: longer than a page, it runs on overleaf between paragraphs under the same heading |
| `{ type: "back", headline, text?, lines?: [ … ], button?, url?, site?, colsIntro?, cols?: [[ … ]], foot?: [ … ], qr? }` | Back cover; `cols` are office columns, first line semibold; `qr: true` adds the QR code to the Datalign form (skill, Pages: colour and place are the kit's), with the line "Scan to get matched with an advisor." right below it; `qrCaption` replaces that line with the copy's own wording. The headline is set in Bricolage up to six words, in Work Sans Semibold when longer |

### A topic's `body`, in the content's own order

| Item | Use |
|---|---|
| `"text"` | A paragraph. The first one is the lead. One ending in a colon never ends a page |
| `{ type: "sub", text }` | A subhead inside the article; never ends a page |
| `{ type: "list", items: ["…"] }` | Dashed list; breaks between items, two each side |
| `{ type: "steps", items: [{ h?, txt }] }` | Numbered list (numbers on the rail) |
| `{ type: "checklist", label: "Take action", items: [{ h, txt }] }` | Tick boxes; `h` is the item's semibold first sentence; four items or fewer stay together. `page: true` for a checklist page the reader takes to a meeting: questions at 13 / 18, and the list never breaks |
| `{ type: "questions", items: [{ q, options: ["Yes", "No"] }] }` | Questions answered by ticking an option |
| `{ type: "callout", text }` | A set-off definition or quotation longer than 20 words |
| `{ type: "awards", items: [{ title, lines? }] }` | Datalign's awards, each between its two laurel branches: `title` is the award's name ("Platform of the Year"), `lines` the copy's lines under it (["2026 FinTech Breakthrough Awards", "Datalign Advisory"]); two to a row |
| `{ type: "byline", items: [{ lab, name, txt?, photo?, mark? }] }` | Who made and who reviewed the guide, side by side: `lab` ("Created by"), `name`, `txt` (the role); `photo` is the copy's photo of that person in `images/`, shown in a circle; `mark: true` puts the Datalign mark there for a team |
| `{ type: "note", text }` | A note that qualifies the paragraph above it (a model's assumptions), in the notes style; it never sits on a different page from that paragraph |
| `{ type: "button", label, url? }` | The page's one filled button, where the reader is ready to act; `url` is the copy's own address (default `ctaUrl`). Two buttons on one page stop the render |
| `{ type: "exhibit", label?, caption?, sub?, hold?, note?, blocks: [ … ] }` | The article's one exhibit. `label` only when the copy cites it ("Figure 3."); `sub` is the copy's second line under the caption, regular and gray; `note` carries notes and sources (`<br>` between them) |
| `{ type: "sources", items: [{ n, html }] }` | Footnotes at the foot of the article's last page; `n` matches the `<sup>` in the text |

### Exhibit blocks

A worked example of every chart, with its numbers: `~/.datalign-guide/examples/charts/content.js`. Page references, the button, front matter, figures in rows and disclosures that run on: `~/.datalign-guide/examples/layout/content.js`.

| Block | Shape |
|---|---|
| `{ type: "figs", size?: "s", cols?, items: [{ lab?, val, txt?, answer? }] }` | Key figures (1–3); `answer: true` takes the accent (one per exhibit); `size: "s"` for supporting figures. Figures share a baseline; with `cols` below the number of figures (`cols: 1` beside a table) they stack in rows, 24 pt apart |
| `{ type: "table", head?, over?: { span, text }, rows, widths?, right?, rowh?, em?, total? }` | Table. `widths` in px summing to 677.33; `right`: indexes of numeric columns; `rowh`: first column as row heads; `em`: accented columns; `total`: last row is a total. A `<br>` in a cell separates entries; `<span class="dim">…</span>` adds a grey description |
| `{ type: "columns", cols: [{ k?, title?, items: [{ h, sub?, txt?, bullets? }] }] }` | A framework in three columns (Step 1, 2, 3), or two when given two. Each item: `h` its head, `sub` a gray line under it, `txt` a paragraph, `bullets` a dashed list |
| `{ type: "line", xMax, step, yMax, yTicks, xTicks, xLabel, yLabel, series: [{ pts, end, label, answer? }], aside? }` | Line chart; values written at the line ends. Redraw only from the source's own data or stated assumptions |
| `{ type: "ledger", rows: [{ k, v, kind?, accent? }] }` | A sum written out; `kind: "total"` or `"answer"` for the closing rows |
| `{ type: "rows", hd?, rows: [{ name, sub?, v, answer? }] }` | Options compared on one number |
| `{ type: "bars", items: [{ label, v, n, txt?, answer? }], max?, track? }` | Bars, one per amount. `v` is the value as the copy prints it, `n` the number it is drawn from; `txt` is the copy's words after the value ("of the portfolio"); `answer: true` takes the accent. `max` with `track: true` draws the whole (100%) as a light track |
| `{ type: "stack", rows: [{ label?, total?, parts: [{ name?, v, n, accent?, gone? }] }] }` | Stacked bars, one row per state, on one scale. Each part is named inside (or just above when too narrow); `gone: true` draws a part that is lost as a dashed outline; `total` must equal the parts that are not gone |
| `{ type: "gbars", series: ["4%", "7%"], groups: [{ label, bars: [{ v, n, answer? }] }] }` | Grouped bars, horizontal: the group's label on the left, one bar per series with its name from `series` before it and its value after it; `answer` bars take the accent |

## When something goes wrong

| You see | Do |
|---|---|
| `OVER by …` on a page | A single block taller than a page (a very long table or list) can't move: check it splits (tables break between rows; lists between items). Never change type sizes |
| `Missing file: …/images/…` | The picture isn't in `images/` under that name |
| `✗ Script errors on the page: Chart "…": prints … but is drawn from …` | A chart's printed value and its number `n` disagree, or a stacked row's parts don't add up to its total. Check both against the copy; never change the copy's figure to match |
| `✗ Script errors on the page: GUIDE.kind is missing` | Write the kind you judged: `"topic"`, `"city"` or `"company"` (skill, Process step 3) |
| `✗ Script errors on the page: A company guide's pictures are shapes …`, `… cover takes shapes`, `… opener takes a shape` or `No … shape called` | A company guide's cover and openers are the kit's shapes: set `coverShapes` and each part's `art4: { shape }` from the lists above, and remove any photograph or illustration |
| `✗ Script errors on the page: A company guide's shapes come from one family …` | Choose every shape from the cover's family (skill, Images: "Shapes (company guides)") |
| `✗ Script errors on the page: theme.css has no theme stops` | The theme was written before the shapes: `palette.mjs "<Theme>" <5 stops> --out theme.css` writes it again with the stops |
| `✗ Script errors on the page: … has no source` or `… cover is the user's photograph` | A city guide shows the user's photographs, each with `credit`. Ask the user for them; never fill the gap with a generated picture. It takes illustrations only after the user said yes (`generatedOK`) |
| `✗ Script errors on the page: … has no subject` | Mark the photo's main subject: `subject: [left, top, right, bottom]`, fractions of its width and height (skill, Images: "Frame each photo around its main subject") |
| `✗ Script errors on the page: … the frame cuts its main subject` | The subject is wider or taller than the frame, or on the cover reaches up behind the words. Mark a tighter subject only if it still says the chapter; otherwise ask the user for another photo |
| `✗ Script errors on the page: Page reference [[page:…]] can't be placed` | The id names no page: use an article's id, a statement page's, `contents`, `disclosures`, `back` or `part<n>`, spelt as in `content.js` |
| `✗ Script errors on the page: Page N has 2 filled buttons` | One button per page (skill, Pages: "Primary action"): keep the one where the reader is ready to act and set the others as text links |
| `✗ … Type 3` | A font isn't from the kit: the guide must use `_kit/fonts` |
| `✗ … over the 10 MB email limit` | Save pictures as JPEG at quality 90 |
| `The browser didn't start` | Run `doctor.mjs`; if it still fails, ask the user to run the install command |
