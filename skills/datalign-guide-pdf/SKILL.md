---
name: datalign-guide-pdf
description: "Turn the approved text of a Datalign guide into a PDF in the Datalign publication style: High Net Worth, retirement, city guides, company guides (for the employees of a listed or about-to-list company that grants them equity) and any future guide. Use when someone from communications hands over guide copy, asks for a new guide or a new edition, a page or exhibit in a guide, a theme change, illustrations for a guide, or a consistency review of a guide PDF. Triggers on: Datalign guide, financial guide, publication, PDF guide, city guide, company guide, employee guide, high net worth guide, retirement guide, chapter opener, cover, exhibit, theme, palette."
---

# Datalign guide PDF

The communications team writes the words and gets them approved; this skill designs the PDF around them. Never write, rewrite, shorten, reorder or "improve" their copy. Compliance has approved the text before it reaches you, and any change sends the guide back to review.

Every guide is US Letter. Sizes and positions below are in PDF points (612 × 792 pt page). The rendering kit works in CSS pixels on an 816 × 1056 px page: 1 pt = 4/3 px.

**The kit** lives in `~/.datalign-guide` (installed with `npx github:martta-datalign/datalign-guide-skill`). Its commands, the loop from content file to PDF, and the content file's format are in `references/kit.md`: read it before the first guide. If a command fails, run `node ~/.datalign-guide/tools/doctor.mjs`; if that shows a ✗ it can't fix, ask the user to run the install command again.

## Process: walk it every time, in order

1. **Read the content end to end.** List every heading, number, example and source note before deciding anything. The page plan comes from what the content says; planning early makes you invent.
2. **Recommend themes that fit this guide** (design decision, December 2026). Use the theme the user named. Otherwise think before you offer any: the theme sets the mood of the cover, every opener and the button, and one that fights the subject undercuts the copy. Weigh, for this guide:
   - **The subject and the feeling it should leave:** steady and calm for retirement and estate planning, confident and quiet for wealth, warm and encouraging for a first job, gentle for a hard subject (divorce, debt, a death in the family).
   - **The reader:** life stage and age. Loud themes read young: right for early-career readers, wrong for retirees and wealthy families.
   - **The pictures** (judge the kind of guide, step 3, first): a city guide's theme must sit with the city's real daylight colours (water and evergreens, brick, desert stone), from the user's photos once they arrive. A company guide's pictures are shapes drawn from the theme's five colours: a theme whose colours change hue (Aurora Night: night blue, violet, blue, mint) gives them range, where a one-hue theme reads flatter; never the company's own brand colours, which would make the guide look as if the company sent it. A topic guide's theme is carried by objects in its illustrations: pick one the subject's objects can hold.
   - **Red near numbers** reads as a loss in a money guide.
   - **The series:** when you can see the user's other guides, avoid the theme of a recent guide for the same readers.
   Start from the "Reads as" and "Fits" columns in `references/theme-palettes.md`, but judge this guide, not its category. Never offer a theme marked "fails the kit". Then ask "Which Datalign theme should this guide use?" with three to five themes, the best first marked "(recommended)", each with one line on why it suits this guide ("Deep Ocean: calm and steady, and its blues sit with Seattle's water"), and link the full list. Never list themes in the file's order or pick them at random.
   In the same message, ask: "Should the back cover carry the QR code to the Datalign form?" (design decision, December 2026). Yes → `qr: true` on the back page (Pages, "Back cover"). Ask every time: some guides go out where a QR code doesn't belong. The same message says which kind of guide you judged (step 3): for a city guide it asks for the photographs, and for a company guide it proposes a shape for the cover and each chapter opener (Images, "Shapes (company guides)"), so the user hears the plan before any picture exists.
3. **Images: judge the kind of guide yourself, from the content** (design decision, December 2026). Never ask the user whether it is a city or company guide: judge it, write it in `GUIDE.kind` (`"topic"`, `"city"` or `"company"`; the render stops without it) and say which and why in your first message, so a wrong call is caught before any picture is made.
   ```
   Who is the guide for?
   ├── People living in one city or metro area: the title or cover names it ("Atlanta", "Chicago")
   │     and its chapters cover living there (housing, getting around, local taxes) → a city guide.
   ├── The employees of one company that is listed or about to list and grants them equity (stock
   │     options, RSUs): the copy names the company and is written for its people, anywhere in it:
   │     the title, cover, introduction or a chapter ("for Fernwick Freight employees", its IPO, its
   │     stock awards, its lockup) → a company guide, even when most chapters are general money
   │     topics (design decision, December 2026). Its pictures are geometric shapes the kit draws
   │     from the theme: no photographs, no generated illustrations, nothing to ask the user for
   │     (Images, "Shapes (company guides)"). Written for one company's people, but the company
   │     isn't listed or about to list, or grants no equity → ask the user which kind of guide it is.
   │   City guides → real photographs of the city, provided by the user. Ask for them
   │     in your first message (step 2): "Please send the photographs for the cover and each chapter
   │     opener, and tell me where each one comes from", with one line on what each should show
   │     (Images, "Brief every image"). Generate nothing and place nothing until the user answers
   │     (design decision, December 2026).
   │     Never search the web for photos yourself: you cannot know their licence.
   │     The user has no photographs → ask once: "Without photographs, I can make illustrations of
   │       <city> in the guide's illustration style with GPT's image model instead. Is that all
   │       right?" Only after a clear yes: put their words and the date in `GUIDE.generatedOK`, and
   │       make every picture of the guide that way (topic-guide branch below, with the topic
   │       guide's cover and openers). Illustrations only, never a photo-like picture of the city:
   │       residents spot a generated street or skyline as a fake at once. They show the city's
   │       everyday life. No answer, or no → leave the
   │       pictures out until photographs arrive.
   └── Neither: a topic guide (retirement, high net worth, pensions, financial wellness): written for
         no one company's or city's people, though it may name one in an example → generated
         illustrations. Not sure whether the copy is written for one city's people → treat it as a
         city guide and ask for photographs: a wrong guess costs one question. Not sure whether it is
         written for one company's people → ask which kind it is.
         Every illustration comes from GPT's image model (design decision, December 2026): the
         style was tuned on it, and other models' pictures came out far worse. Find the way to
         reach it yourself; ask only when you find none:
         ├── You are GPT (Codex or ChatGPT) with your own image tool → use it. Never draw
         │     illustrations in code.
         ├── Figma's tools are loaded here (`generate_image`) → generate there with GPT's model
         │     (Images, "Generating in Figma").
         └── Neither → ask once, with the theme question: "I can't find an image tool connected
               here. Do you have Figma with a Full seat? If not, I'll give you a prompt for every
               picture to make in ChatGPT."
               ├── Figma → give the steps to connect it (README, "Illustrations for topic guides")
               │     and wait.
               └── No Figma, or only ChatGPT in a browser → a prompt for every picture (Images,
                     "Prompts instead of pictures"). Never ask them to install a tool first.
         Both found → GPT's own tool first. Never suggest an image tool that doesn't use GPT's
         model. Say which tool you are using when you confirm the plan, so the user can redirect you.
   ```
   State your judgement in your first message and again in the hand-off ("Judged a city guide: the title names Atlanta and every chapter is about living there"; "Judged a company guide: written for Fernwick Freight employees ahead of its listing, so its pictures are shapes"), so a wrong call is easy to spot. Then follow "Images".
4. **Sort the content** into page types (Sorting the content).
5. **Fill no gap with your own words.** When a slot has no copy (a chapter title or lead, the cover lead, a button label, a caption), propose wording, list it in the hand-off as "Proposed, needs approval", and mark it in the content file with `// PROPOSED: <why>`. Never ship a proposed line as if it were approved.
6. **Plan the pages**: one reading task per page (Pages), each exhibit kept from the copy's own chart or chosen from the ladder (Exhibits).
7. **Set every page** with Type, Grid, Spacing and Colour. These values are fixed: never change a size or a gap to make one page fit.
8. **Render and fit.** When an article overflows, walk this in order and stop at the first step that fits:
   1. Headline is a question, and the answer then fits one page → the question gets its own page; the next page answers it without repeating the headline.
   2. Any other headline → the article continues overleaf: the exhibit on the first page and what follows it overleaf, or the exhibit itself overleaf.
   3. Still too long → the article flows: it keeps its headline on its first page (no question page, which only earns its place when the answer fits facing it) and runs on at a paragraph or exhibit boundary. A paragraph never breaks across pages.
   4. A table taller than a whole page → it breaks between rows; every piece repeats the heading row, and the note ends the last piece. A table that fits a page moves whole instead. A framework set in columns breaks the same way, between items, repeating the column heads.
   5. A list runs on overleaf between items, never inside one, and keeps at least two items on each side of the break. A "Take action" list of four items or fewer never breaks: it moves whole, and neither does a meeting checklist.
   6. A subhead, and a paragraph that ends with a colon ("we present these two questions:"), never end a page: they move overleaf with what they introduce.

   Never cut copy, shrink type or tighten spacing to avoid a split; the white space is the look. A short last page (one paragraph and the sources) is the cost of keeping every word.
9. **Check the file**: every font embedded as TrueType, never Type 3 (variable fonts embed as Type 3 and print badly), and the file under 10 MB so it can be emailed: `render.mjs` checks both after every render (`check-pdf.mjs` checks any PDF). Then check that contents links and page numbers land on the right pages and the whole button rectangle is clickable.
10. **Review the proof** at two scales (Review). Write down each finding and what you changed. Never claim the review without having looked at every page.
11. **Hand off a numbered version** (design decision, December 2026). Every PDF anyone receives is a release: `render.mjs <guide.html> --release "<what changed>"` writes `out/v<N>/<guide>-v<N>.pdf`, puts the version in the PDF's title and subject, and adds a row to `out/VERSIONS.md`. The renders of the fit loop go to `out/proof/` and are never handed over. Start the hand-off with the version and what changed since the one before ("v3: QR code on the back cover; v2 had none"). Never overwrite, rename or delete an earlier version, and when the user asks for a change, the answer is the next version. Then: the PDF, the list of proposed lines, every exhibit whose form differs from the copy's own with the reason (Exhibits), and where every image came from, or, when the user had no image tool, the prompts still waiting for pictures.

## Sorting the content

```
For each section of the content:
├── Legal, risk or regulatory notes          → disclosures (the page before the back cover)
├── Contact details, offices, "get in touch"  → back cover
├── A single quotation or a framing question  → question or statement page
├── A list of questions to ask an advisor     → checklist page
├── About the firm, awards, client surveys,
│   how an advisor or Datalign helps          → the last chapter, "Working with …"
└── Explains something to the reader          → an article page: one question, one page
```

Then group the article pages into chapters:
- 3 or 4 chapters before "Working with …", each named for the question the reader has at that point.
- 2 to 4 articles per chapter. A chapter with one article joins its neighbour: an opener for a single page costs a page and interrupts the reading.
- Exception: a numbered set the source introduces under one heading ("Here are 10 practical measures to consider") stays one chapter, whatever its length, with the source's heading as the chapter name. Splitting it breaks the count the source promised the reader.
- Keep the content's own headings. If one reads as generic, flag it in the hand-off; never rewrite it.
- Every guide ends with the "Working with …" chapter, the disclosures and the back cover. The guide exists to lead the reader to that step.

## Pages

Read the page before and after each page you set. Give each page one reading task. Signal any change of example, population or time period before the reader compares numbers.

- **Cover.** Guide title, short lead, one button, one picture. The title must read first at thumbnail size. A topic guide's dark cover uses the theme's darkest stop with white type and the white logo, and its illustration below; the cover is the only dark page at the first level. A city guide's cover is a full-bleed photograph with the title block in its clean sky (Images, "City guide cover"). A company guide's cover sits on the theme's darkest with white type, the title block at the top, a band of shapes in the middle and the copy's awards at the foot (Images, "Shapes (company guides)").
- **Contents.** Chapter name and its summary on the left rail; the page range right-aligned on the chapter name's baseline. The chapter name is the link. Page numbers come from the final page sequence, never typed: pages move when articles split.
- **Chapter opener.** Part label, title, short lead and the linked topic list together on a light field (white, a light neutral or a pale tint of the theme) above one picture (an illustration; a photograph in a city guide; shapes in a company guide) that runs edge to edge across the bottom, 612 pt wide and about 44% of the page. Title, lead and topic names in black; the Part label and "In this chapter" in the theme colour, so the two labels mark the chapter's place in the guide while the words people read stay black. Use the palette tool's `op-label` (the accent walked darker along the theme's own gradient until 4.8:1 on the opener field), never the paper accent, which falls under 4.5:1 on a pale tint. The folio sits upper right because the image reaches the bottom edge. Never a dark opener: a dark cover and light openers keep the two levels apart.
- **Question or statement page.** A pause before a real shift or a worked answer, used only when the next page answers it. On white, one black question or verified quotation from the left rail, starting at the same height on every such page (285 pt from the top, a little below the middle), with the attribution in gray and the folio. Only for 20 words or fewer: at 48 pt a longer text runs off the page. A longer set-off definition or quotation stays in its article as a callout (Work Sans Semibold 20 / 24, 48 pt above and below), right after the paragraph that introduces it.
- **Article page.** Headline, lead, at most one exhibit, then the rest of the content's text, then sources. When the content interleaves paragraphs, subheads, lists, the exhibit and a "Take action" list, keep its order exactly (in the kit, a topic's `body`) rather than forcing it into lead, exhibit, rest.
- **"Take action" and other tick lists inside an article.** The content's own label in Semibold, then each item with an empty tick box hanging at the rail and its first sentence in Semibold, as the content sets it. No tinted box behind it: 48 pt of space above sets it apart.
- **Checklist.** A checklist the reader takes to a meeting (the questions to ask an advisor) fits on one page with its headline, lead and link whenever it can, so it prints as one sheet to bring along (design decision, December 2026). Questions in the checklist size (Spacing); when the page cannot hold it all, the whole list moves overleaf together and never breaks. One shared notes area when room is left. Give a worksheet more pages only when each question needs its own space to write.
- **Primary action.** One filled button per page, only where the reader is ready to act: approved accent fill, white Work Sans Semibold text, a short action verb, at least 36 pt tall, the whole rectangle clickable (in an article, the kit's `button` block; the render stops when a page has two). Place advisor matching after the reader has context, for example on the page that follows the checklist. Chapter navigation and sources stay text links.
- **Disclosures.** The complete text, white type on the theme's darkest stop. Longer than a page, it runs on overleaf between paragraphs, never inside one, under the same heading.
- **Back cover.** The theme colour with a light, high-contrast button and the contact lines. Its headline follows the question-page rule (Type): Bricolage for six words or fewer, a longer sentence in Work Sans Semibold.
- **QR code to the Datalign form** (back cover, when the user said yes in Process step 2). It opens https://match.datalignadvisory.com; the kit draws that one fixed code as vector squares, so never paste a picture of a QR code or make a new one. 90 pt square (1.25 in): smaller prints fail to scan. Its colour (design decision, December 2026) must reach 4.5:1 against the page behind it: WCAG asks 3:1 for graphics, but a camera has to read this one, and the back cover isn't always the same colour. Within that, it keeps the page balanced by adding no new colour: it takes the colour of what it sits beside (the button's fill, or the footer's ink in the corner), else the headline's ink, which always passes. The kit chooses and records the ratio; check it reads as one pair with its neighbour. It sits on the right rail beside the button, tops level, or, when that would come within 24 px of the text, in the bottom corner level with the footer's last line. If neither place is clear the render fails: tell the user rather than shrinking it. Right below it, a line of call to action in plain text, never a button: the series' standard line "Scan to get matched with an advisor." (design decision, December 2026), or the copy's own wording when it has one (`qrCaption`). It is Semibold 12 / 16 in the code's colour, 12 pt under the code (clear of the quiet zone a scanner needs), and wraps within the code's width; the kit sets it and keeps code and line together as one link. Name the line in the hand-off so compliance sees it.
- **Bylines** (who made the guide and who reviewed it; design decision, December 2026): side by side on the two-column grid, each with its label (Semibold 12 / 16), name (Semibold 14 / 22, the body size: a name is not a figure) and role (Regular 12 / 16). The photo the copy supplies of the person named sits in a 40 pt circle beside the name; a team carries the Datalign mark there instead. Use only that photo, never a stock or generated face, and ask for the original when the copy's is small (under about 170 px it prints soft).
- **Datalign's awards** (design decision, December 2026): wherever the copy shows one of Datalign's awards ("Platform of the Year", an awards finalist), it keeps its laurel branches, one on each side, as Datalign shows its awards everywhere. The branches tell the reader at a glance that it is an award; without them it reads as one more line of text. Use the kit's `awards` block: it draws the branches from Datalign's own badge, in the page's ink (black on white, white on dark), with the award's name (Semibold 14 / 22) and the copy's lines under it (Regular 12 / 16) centred between them, two awards to a row on the two-column grid, the left branch on the rail. Never redraw, recolour or swap the branches for another icon, and never set an award as a key figure. The words stay exactly as the copy gives them; the text that explains each award stays on the disclosures page.
- **Running head and footer.** On reading pages: the Datalign logo in black on the left rail, the chapter name in gray at the right rail (front matter, before the first chapter, has no chapter name: the logo alone); the footer carries the page number only. The logo is pure black on white and pure white on dark.

## Exhibits

**Start from the copy's own exhibit** (design decision, December 2026). When the copy shows a section as a chart, keep a chart: the comms team chose it, and readers take in proportions faster from bars than from a column of numbers. Redraw it in the house style (Charts, below) unless it is unsound. When the copy shows no chart, judge the plainest form that carries the point, from the ladder.

```
Did the copy show this as a chart?
├── Yes, and it is sound         → the same chart, redrawn: grouped bars stay grouped bars, a stacked bar stays a stacked bar
├── Yes, but it is unsound       → the nearest sound chart of the same numbers (the list below); none works → the ladder
└── No: text, a table, cards     → the ladder
```

A chart in the copy is unsound, and is redrawn, when:
- the reader has to match colours to a key → name every bar and part in words on the chart; one stacked bar whose parts cannot all be named in place → bars, one per part; several stacked bars of more than three parts each → a table;
- it is a pie, a donut or 3D → the same numbers as bars;
- its bars do not start at zero, or it has two axes → one scale from zero;
- one bar shows one number → a key figure;
- it needs more than one accent or more than three series → the ladder;
- its values disagree with the printed ones, or its parts do not add up to the stated total → do not redraw it: ask the user, because the copy and the chart say different things and only the comms team can say which is right.

```
What is the point of this section?
├── One fact                                           → no exhibit; the text says it
├── 1–3 numbers                                        → key figures
├── A number that comes from a sum                     → the sum written out ("Less:" lines, the answer row last)
├── 3–6 things in no particular order                  → a list
├── 3–6 things in an order, or to do                   → numbered steps
├── 2–6 amounts in one unit, and the point is how they
│   compare (the largest, each one's share of a total) → bars, one per amount
├── One total made of 2–3 parts, in 2–3 states
│   (before and after, household A and B)              → stacked bars
├── 2–3 series across a few groups ($10,000, $20,000
│   and $50,000, each at 4% and at 7%)                 → grouped bars
├── Several options on the same criteria               → a table
└── A trend over time                                  → a line chart
```

Take the first branch that carries the whole point. Each step down costs the reader effort, so it must show something the one above cannot.
- One bar on its own only repeats its number: bars earn their place next to other bars on one scale. A single amount is a key figure, not a bar.
- Never repeat a value. A figure in an exhibit is not repeated in its note or the text.
- One subject per exhibit takes the theme accent: the answer, or in a chart the bar or part the text is about. The accent may mark that subject twice (its bar and its figure), never two different things: two accents make the reader choose. A key figure beside a chart whose accent marks something else stays black.
- No legends, colour keys, pies or 3D. Name every bar and every part in words on the chart: readers on paper and in greyscale cannot match swatches, and the accent and the gray of the marks can print as the same gray.
- **No exhibit numbers or generic labels** ("Exhibit 3"), unless the user asks for them, or the approved copy cites them ("Figure 3 shows …"): then keep the content's own number, in gray above the caption, because the copy cannot change and a dangling "Figure 3" sends readers looking. Add a short caption only when it gives a unit, time period, population, measure or benchmark that the headline and labels leave unclear. Cross-reference by topic name or page link.
- Keep every qualification, source and "hypothetical" label the content carries.

**Numbers.** A figure the reader should remember is set large, labelled, and alone on its line; everything else stays in the text or a table.
- **Hero figures** (Bricolage 760, 48 / 52 pt) are the answer and anything it is directly compared with: before and after, three claiming ages, net worth beside investable assets. Only the answer takes the accent; the figures it is compared with stay black, so the eye lands on one number.
- **Supporting figures** (Work Sans Semibold 20 / 24 pt) are the inputs to an answer: sale proceeds, cost, gain.
- **Labels and captions:** a short label sits above each figure (Semibold 12 / 16 pt: "Age 62", "Before", "Net worth"); a caption below says what the figure measures (Regular 12 / 16 pt), in Semibold under the accented one. Never repeat the label inside the caption.
- **Figures in a row share one baseline.** Label, figure and caption each sit on a row shared across the figures: labels align to the bottom, so a label that wraps to two lines grows upward and its figure stays on the line with the others; captions align to the top. A figure without a label or caption leaves that row empty. Never let a long label push its figure down: unequal baselines read as unequal values.
- **Parallel figures** sit on the grid columns (two at 52 and 316 pt, three at 52, 228 and 404 pt) and share a first baseline, so they read as one comparison.
- **A sum written out:** each line's label on the left in body text, its amount on the right in Semibold 20 pt on one right edge; a light rule closes the sum; the answer row has a Semibold label and a hero figure in the accent.
- **Signs and precision:** a negative amount takes a true minus before the currency sign (−$60,000), never a hyphen. Figures compared with each other keep the same precision. Words the content attaches to a figure ("About 19%", "More than three million") stay part of the figure.

**Tables.** Set column widths from the actual rows, inside the outer rails; widen the table before reducing type. A column of amounts, counts or percentages shares one right edge for its heading lines and its values, with tabular figures and the same precision throughout the comparison. A column of categories, prose or mixed content shares one left edge. All headings and all cells in a row share a first baseline. Cells are 12 / 18 pt, smaller than the body, so a table reads as reference with air between its lines. A black rule runs under the heading row, or across the top when the content gives no headings; light gray rules separate the rows. Never invent column headings the content does not give. Rules only where they track rows, mark a total or give a baseline.

**Charts** (design decision, December 2026). Every chart is drawn from the numbers the copy prints, on one scale that starts at zero. Each value is written at its mark and every bar or part is named in words, so a chart needs no axis, gridlines or legend. The bar or part the text is about takes the accent; the others are gray (#595959); a part that is gone (what a fall took away) is a dashed outline with its value.
- **Bars, one per amount:** the label on the left rail (Regular 13 / 18); the bars start 24 pt past the longest label, never before the 132 pt line (a label reaching past 316 pt wraps there); 15 pt thick, 40 pt from bar to bar; the value 12 pt past the bar's end (Semibold 14 / 22), with the copy's words after it ("of the portfolio") in Regular. A share of a whole may draw the whole as a light track, and the values then line up past it. Keep the copy's order.
- **Stacked bars:** one row per state, its label on the left rail (Semibold 14 / 22), the bars starting as for single bars; all rows on one scale, so a smaller total is a shorter bar; 23 pt thick, 64 pt from bar to bar; each part named inside in white, 9 pt in (Semibold 12 / 16), or just above it when the part is too narrow; the total at the right rail (Semibold 14 / 22).
- **Grouped bars:** horizontal, one group per category: the group's label on the left rail (Regular 13 / 18), then one bar per series, 10 pt thick and 6 pt apart, the series' name just before each bar (Regular 12 / 16) and its value just past its end (Semibold 12 / 16); 56 pt from group to group. When the copy's label names the series inside it ("$10,000 saved · 4% / 7% a year"), the series' names move to their bars and the rest of the label stays with the group; say so in the hand-off.
- **Line charts:** each line's end value and name at its end, the answer line in the accent and the others black; the axis name sits above the axis, never rotated over the tick labels.
- Redraw only from the source's own data or stated assumptions. The kit draws every length from the number given with each printed value, and stops the render when a value or a total disagrees with its numbers: check both against the copy, and never change the copy's figure to match.

## Type

Bricolage Grotesque for short display moments: the cover, chapter titles, short questions and key figures. Work Sans for everything else. Bricolage 760 suits two to six words; set across a whole sentence it turns into a black block, so a quotation or a longer question takes Work Sans Semibold instead. One style per role across the guide; no other families, no other sizes. Embed both fonts from static instances, never the variable fonts: Work Sans at its weights, Bricolage at 760 and the 54 pt optical size (its 96 pt cut is tighter and harsher than any size the guide sets).

| Role | Typeface and weight | Size / line height (pt) |
|---|---|---|
| Guide title on the cover | Bricolage Grotesque 760 | 60 / 58 |
| Chapter title on an opener | Bricolage Grotesque 760 | 54 / 56 |
| Question page or back-cover headline, six words or fewer | Bricolage Grotesque 760 | 54 / 56 |
| Quotation, or a question or back-cover headline longer than six words | Work Sans Semibold 600 | 48 / 48, tracking −3% |
| Contents, article and checklist headline | Work Sans Semibold 600 | 36 / 41 |
| Hero figure: the answer, and the figures it is compared with | Bricolage Grotesque 760 | 48 / 52 |
| Supporting figure, a line of a sum | Work Sans Semibold 600 | 20 / 24 |
| Table headings, short captions, the label above a figure | Work Sans Semibold 600 | 12 / 16 |
| The caption below a figure | Work Sans Regular 400 | 12 / 16 |
| Body, lead and list text | Work Sans Regular 400 | 14 / 22 |
| Table cells | Work Sans Regular 400 (row heads Semibold 600) | 12 / 18 |
| Chart labels (a stacked bar's row label: Semibold 14 / 22) | Work Sans Regular 400 | 13 / 18 |
| Chart values and totals | Work Sans Semibold 600 | 14 / 22 |
| Names inside a stacked bar; a grouped bar's series name and value | Work Sans Semibold 600 / Regular 400 | 12 / 16 |
| Checklist questions | Work Sans Regular 400 | 13 / 18 |
| Notes and sources | Work Sans Regular 400 | 10 / 15 |

- The cover and chapter openers are the strongest title moments. The same semibold headline opens every article, table and checklist page, so readers recognise where a page starts.
- Sentence case for every heading. One or two lines on an article page; a question or statement page may take a third line when the wording breaks naturally.

## Grid

- Outer rails at 52 pt and 560 pt from the left trim. Headlines, leads, paragraphs, exhibits and notes all start at 52 pt.
- Prose runs at a 428 pt measure, with the same left edge above and below an exhibit. Wide tables and comparison blocks may reach the right rail.
- Hanging indents only where they mark a real structure: numbers and labels on the left rail with their text at 132 pt; a plain dash on the rail with its text 18 pt in, so the dash stays with its line; checkboxes indented 25 pt, sharing that edge with the notes area.
- Parallel blocks: two columns start at 52 and 316 pt, three at 52, 228 and 404 pt, with 20 pt gutters. Align their first baselines.

## Spacing

Measure text gaps between baselines.
- 42 pt from the last headline baseline to the first line of the lead. Body on 22 pt leading, 8 pt between paragraphs.
- An exhibit on an article's first page starts 320 pt from the top or 48 pt after the text above it, whichever is lower, so exhibits line up across the guide. The height is adjustable: `GUIDE.exhibitTop` sets it for the guide (in pt; 0 turns it off), and an exhibit's own `hold` (pt, or false) overrides it. Change it only when the proof shows a gap a reader would take for a mistake, such as a tall gap under a headline with no text before the exhibit. Never change it to make pages fit: in three test guides, turning it off changed no page count.
- 32 pt from a caption to the first table heading or chart label, and from the last data baseline to the note. 48 pt after the note before the text resumes. An exhibit that ends on a figure's caption, with no note after it, keeps 64 pt from the caption's baseline to the next text (design decision, December 2026): the caption and the text are the same black regular type, so at 48 pt the caption reads as the first line of the explanation; the space alone keeps the figure, its caption and the explanation apart. A calculation between a lead and a separate results block gets 48 pt on both sides, measured from the last baseline of the longer column.
- Tables: 18 pt leading in cells, 16 pt extra after the tallest cell of each body row, 36 pt from the last heading baseline to the first body row, at least 16 pt between columns. Inside one cell, 8 pt extra between distinct entries (two awards); a single wrapped entry keeps the normal leading. Dividers sit in the space between rows.
- Checklist: 13 pt questions on 18 pt leading, 8 pt extra between items, a clarification directly under the question it answers, one notes area with 28 pt between writing rules.

## Colour

- **Reading pages** (contents, question pages, articles, checklists): pure white paper `#FFFFFF`, pure black type `#000000` for titles, body, table text, chart labels and text links. Neutral gray `#595959` for notes, sources and running metadata. Palette-coloured text or a tinted page tints the whole guide: Matcha Latte read as "too green".
- **The theme goes to**: the illustrations, chapter opener fields (as a pale tint) and their two labels, one key value or data mark per exhibit, the filled button, and the dark cover, disclosures and back cover.
- **The accent** for the button and key values is the first colour along the theme's own gradient, from its 50% stop toward its dark end, that reaches 4.8:1 on white: `new-guide.mjs` works it out from the theme's name and checks every pair (`palette.mjs` does the work). White button text needs that 4.8:1; never pick the accent by eye.
- **One main use of colour per page.** Check the cover, chapter openers and closing pages together at thumbnail size. If one hue dominates several pages in a row, or both an illustration and the field around it, move one of those surfaces to white or a neutral.
- Solid colours only: no gradients, tints behind text blocks, shaded boxes or coloured side bars. The illustrations provide the texture.
- **Dividers only where they carry structure or measurably help reading:** table rows, a total or answer row, a line to write on. Never between contents entries, list items, paragraphs or sections: space and type already group them, and every extra line makes the page busier.

## Images

Process step 3 decides the source: generated illustrations for a topic guide, photographs from the user for a city guide (a city guide takes generated illustrations only when the user has no photographs and said yes to them, and then every picture is one: never a mix), and shapes the kit draws for a company guide (their own section below). Every photograph and illustration gets the same brief and the same review. For a city guide the brief is what you ask the user for ("a daylight street of homes in an Atlanta neighbourhood, for the housing chapter").

**Brief every image before it exists.**
1. Write the page's question or promise, the specific subject that expresses it, and the connection in one sentence.
2. If the same picture would fit several unrelated guides or chapters equally well, choose a more specific subject. A retirement guide: a notebook used to plan spending, seedlings at different stages, water released through a sluice: three different planning tasks, three different pictures.
3. If the connection needs more than one sentence to explain, the subject fails, however good it looks.
4. The picture must feel hopeful. Calm is fine; negative or hopeless never. Readers open a pensions or retirement guide already worried about money, and chapters such as a gender gap or divorce are heavy on their own: the picture is where the guide shows that things can go well. Walk this for every subject:
   - Is anyone or anything stuck, broken, lost, alone in an empty place, waiting, turning away or heading into the dark? → change the subject.
   - Does the chapter name a problem (a gap, an imbalance, a divorce)? → show it being put right or the way through it, never the problem at its worst: a river crossed on stepping stones, not a river with no way across.
   - Light: full daylight, always. Never dusk, night or a dark sky, on the cover too: a dark cover takes a daylight picture with a hard top edge (`GUIDE.coverArtEdge = "hard"`), never a night sky that blends into it. A navy-sky dawn cover (a lone walker climbing steps toward a glow) read as "creepy" and was regenerated.
   - People act, together or with something in their hands: planting, carrying, sorting, talking. Never a lone figure seen from behind walking away, and never a path, stairs or road that leads into a glow on the horizon: together they read as death or the afterlife.
   - Never: storms, rain, fog, bare winter trees, dead or wilting plants, ruins, abandoned or broken things, closed gates, dead ends, cliff edges, falling or sinking, a hunched or crying figure.
   - Placing: on a dark cover the daylight picture starts 48 pt below the cover's words and runs to the bottom with a hard edge. On an opener, fade the picture's top 30 pt into the field (`GUIDE.openerArtFade`) only when it was briefed with a flat field-coloured sky or wall; a picture with detail at its top (chairs, a wall, trees) keeps a hard edge, because a fade over detail reads as fog.

**Generating illustrations (topic guides).** Use the tool from Process step 3; with none, give the user the prompts (Prompts instead of pictures). Before writing a prompt, open the style references (`references/images.md`); GPT's tool and any tool that accepts reference images gets one or two of them as style references, never as the subject. Every source gets the same prompt, built from the brief:

> Editorial illustration, wide, [cover: for the bottom of the cover, about 1.6 : 1 / chapter opener: 612 × 350 pt, for a bottom bleed]. Subject: [subject from the brief, and what to leave out]. Mood: positive and hopeful, calm and grounded in everyday life; clear daylight. One strong shape. The sky across the top quarter is flat [cover: clear daylight blue / opener: the opener field colour] with no detail [opener: so it blends into the page above]. Style: soft, flat gouache shapes with a gentle paper grain, like a quiet picture-book spread; few elements, large calm areas, clean silhouettes, no outlines, no small detail, no photographic lighting. Colours by material: sky, water, paper, stone and wood keep their natural colours; carry the theme ([theme name]: [its 5 hex stops]) through recognisable objects and details; the deepest shadows use [the theme's darkest stop]. People only small and at a distance, no recognisable faces. No storms, rain, fog, bare trees, broken or abandoned things, dead ends. No text, logos, money, coins, charts or piggy banks.

- The deepest shadows come from the theme so no dark from another palette appears at random. Ask for the largest size the tool offers.
- Name what to leave out ("no buildings, no village, no lights"). Without it the model fills the scene with a village, a church and a sunset: a first Peacock cover came back that busy and was regenerated.
- Never ask for a sunset or orange sky: warm light against the theme's cool stops reads as a clash.
- A chapter opener whose text runs long gets a shorter band (the kit crops the picture around its middle). Brief that picture with the subject in the middle third of its height.

**Generating in Figma**, when the Figma MCP is connected: create a new draft design file on a team where the user has a Full seat (its AI credits pay for every image). `whoami` lists their teams and seats: with one such team, use it; with several, ask which one; then `generate_image` with model `gpt-image-2.5-sunburst`, one call per image. A call can time out while the image is still made: list the file's frames before generating again, and fetch a finished frame with `download_assets`. Download every image at once (the links expire in 7 days), keep the PNG, place a JPEG at quality 90 (a guide with five PNGs weighed 11.7 MB, with JPEGs 2.2 MB). The output is 1536 px wide: fine on screen, soft in print, so say so in the hand-off. A Free Weave plan cannot run the GPT image models.

**Prompts instead of pictures**, when no image tool is connected and the user has none to connect. Write a prompt for every picture, so they can make the pictures themselves or pass the job to a colleague:
1. Brief each picture as for any other source (Brief every image) and build its prompt from the template above.
2. Put them all in `images/prompts.md` in the guide folder, one section per picture: where it goes ("Cover", "Part 2 opener"), the one-sentence brief, the full prompt, the shape (cover: landscape, about 1.6 : 1; opener: wide, about 7 : 4), and the file name to save it as (`images/cover.png`, `images/part-2.png`). Paste the same sections in your reply.
3. Recommend ChatGPT for the pictures, since the style was tuned on GPT's image model, at the largest size it offers, saved as PNG.
4. Render the proof without the pictures meanwhile: the cover and the openers keep their colour fields. Say which pictures are missing.
5. When the pictures come back, review each one (Review every image) before placing it, and re-brief any that fail.

**Photographs (city guides).** A city guide shows the real city in photographs, on the cover and the chapter openers, and the user provides every one of them; topic guides use generated illustrations, company guides the kit's shapes.
- Source: ask where each photo comes from before using it. The user's own or commissioned photos, or a licence from a library (Unsplash, Unsplash+, Adobe Stock): allowed. Pinterest, Google Images or any other website: never, because those photos belong to someone else and give no right to reuse. Credit every photo on the disclosures page ("Photography: <photographer> / Unsplash").
- A chapter with no usable photo: tell the user what it needs, from the brief, and leave that opener without a picture until it arrives. Never fill the gap with a generated image or a photo you found yourself.
- Subject: places residents use (a park, a neighbourhood street, a transit platform, a trail), not only landmarks; the chapter's own subject when there is one (homes for housing, a platform or trail for getting around).
- Review each candidate in this order and stop at the first failure:
  1. Real? Warped towers, melted detail or impossible light mean a generated image: reject.
  2. Daylight? Dusk, night or a storm sky: reject (the Hope rule).
  3. Logos, brand names, billboards, shop signs, murals, public art or recognisable faces? Crop them out of the file if the crop keeps the subject, then mark the subject on the cropped photo; otherwise reject. Licences don't cover them, and in a financial guide a face reads as a client testimonial.
  4. At least 2550 px wide after cropping, for a full-width placement.
  5. Placed in its frame at page size, does it still feel like a good day? A crop can turn a bright photo dark and empty (an empty interchange at sunset): reject.
- Colours stay real: no duotone, tint or recolouring. The theme sits with the photos (Process step 2).
- On an opener the photo fills the band with a hard edge, no fade: a photo's top carries detail.
- **Frame each photo around its main subject** (design decision, December 2026). A photo fills a fixed frame, and left to itself the frame keeps the photo's middle: a landscape photo on the portrait cover loses more than half its width, an opener band keeps a strip across it, and whatever sits in the middle (an empty street, sky) wins over what the photo was chosen for. Before placing a photo, name its main subject from its brief (the row of Victorian houses, not "San Francisco") and mark it with `subject`: its box on the photo as [left, top, right, bottom], fractions of the photo's width and height, drawn tight around the subject's edges as you see them in the photo. The kit moves the photo so the subject sits as near the middle of what the reader sees as the photo allows: an opener's band, or on the cover the photo below the cover's words. It stops the render when the frame would cut the subject, or when a cover's subject reaches up behind the words. Then mark a tighter subject only if it still says the chapter (the bridge's tower and its cables, not half the bridge); otherwise ask for another photo. Never shrink the box just to pass the check. At page size, check that the subject reads first, whole.

**City guide cover** (design decision, December 2026). The photograph fills the cover and the title block sits in its sky.
- Choose the cover photo for a clean sky over the top 40% of the page, where the series label, title, lead and button sit. If no candidate has one, ask for another photo. Never set the title over buildings or trees, and never rescue it with a gradient or a tinted box.
- Ink: black type and logo on a pale sky (the default), white on a deep one (`coverPhoto.ink: "light"`). Run `node ~/.datalign-guide/tools/cover-contrast.mjs <guide.html>`: it measures the photo behind each line of cover type. The title needs at least 3:1 against the darkest 5% of its background for black type (the brightest 5% for white), the smaller lines at least 4.5:1. If neither ink passes, choose another photo: the frame follows the photo's subject, so the sky behind the words can't be moved.
- The button keeps the accent fill with white text.

**Shapes (company guides)** (design decision, December 2026). A company guide's cover and chapter openers carry geometric shapes the kit draws from the theme's five colours, in place of photographs or illustrations: they read as modern and calm, belong to no one, and never show the company. You choose a type in `content.js`; the kit draws it at the size the page leaves (`references/kit.md`).
- **Cover:** `GUIDE.coverShapes` takes one of four types. Every cover sits on the theme's darkest with white type, never on white (design decision, December 2026): a white cover reads as an unfinished page. The title block sits at the top, the shapes fill the band between the button and the awards, and the copy's awards stand at the foot with their laurels (`GUIDE.coverAwards`).

  | Type | Family | What it says |
  |---|---|---|
  | `routes` | lines | Four lines share one station, then each leaves at its own point and height: what comes next is personal |
  | `circles` | circles | One circle caught in motion, gaining strength as it rises: the listing |
  | `quarters` | quarters | Quarter circles keep changing direction: one decision turning into the next |
  | `steps` | solid (3D) | Blocks rise in steps across the page, lighter as they climb: shares vesting |

- **Chapter openers:** each part's `art4: { shape }`, on the opener field, running off the left, right and bottom edges.

  | Type | Family | What it says |
  |---|---|---|
  | `stepRoute` | lines | Three lines climb in steps with a station at every step: vesting dates |
  | `turn` | lines | Six lines rise and turn together: every grant turns at the listing |
  | `fourWays` | lines | Four lines leave one station in four directions: hold, sell over time, give, borrow |
  | `arcTiles` | lines | Tiles of arcs join into continuous paths: one decision connects to the next |
  | `waves` | lines | Stripes ripple more towards the right: the price can move between payout and sale |
  | `twoCorners` | lines | Rings from the two bottom corners cross in the middle: two ways of looking at one position |
  | `rising` | circles | One circle rises out of the foot and ends solid: the listing |
  | `oneIntoMany` | circles | One large circle, and the same weight spread across smaller ones: diversifying |
  | `ripples` | circles | Rings spread from one point: one decision affects several others |
  | `circlesInSquares` | circles | Large squares, one circle each, open squares between: no two people want the same thing |
  | `dots` | circles | Dots grow from left to right: what accrues over time |
  | `clock` | circles | Circles split in two, the split turning a little further each time: timing |
  | `fan` | circles | Segments open out from one point: one holding, several directions |
  | `fit` | quarters | A field of quarter circles; at its centre four meet and close into one circle: the right fit |
  | `steps` | solid (3D) | White blocks climbing in steps out of the foot of the page: vesting |
  | `blocks` | solid (3D) | One symmetrical stepped block of cubes: building up as you vest |
  | `cornerSquares` | squares | Squares sharing one corner, standing on the foot: a grant inside a plan inside your wealth |

- **One family per guide** (design decision, December 2026): the cover and every opener come from the same family, so the chapters look like one set. Three-dimensional shapes (solid) never mix with flat ones, and flat ones keep to one style too: lines with lines, circles with circles. The kit stops a guide that mixes them. Choose the family first, from the cover's idea and the number of chapters: a guide needs a different opener type for each chapter, so lines (six openers) and circles (seven) serve any guide, solid (two) and quarters (one) only a short one, and squares has no cover yet.

- **Choose by the chapter, within the family:** brief each like a picture, the chapter's question and the type whose idea fits it, in one sentence ("Part 4, once the lockup ends, what are my choices? `fourWays`: four lines leave one station: hold, sell over time, give, borrow"). Give each chapter a different type; the cover's type may come back on the chapter it fits best. Propose the set in your first message.
- **Balance** (design decision, December 2026): a page of shapes is either one object, centred or symmetrical, or a field that breathes, with large modules and open space between them. A single object off to one side read as unbalanced, a grid of many small ringed circles as too much, and a lone circle or two lines as unfinished. The types in the kit are the ones that passed; never draw a type of your own without the design team.
- **Colour:** only the theme's stops, which `palette.mjs` writes into `theme.css` (`--s0` … `--s4`), plus white. Never the company's brand colours, logo, products or offices: the guide would look as if the company sent it, and it didn't.
- **Nothing copied** (design decision, December 2026): every type is built from general geometric techniques (lines, steps, quarter circles, rings, cubes, dots, waves, a fan), never from a particular artwork. A new type keeps to that: never an artist's composition, proportions or colour scheme, and never an artist's name on it.
- **Review at thumbnail size:** each opener's shape reads as different from its neighbours', and the cover's title still reads first.

**Review every image before placing it.**
- **Subject:** a reader who sees the opener before its title can guess the chapter, or sees why the picture belongs once they read it.
- **Hope:** look at the picture without its title and ask whether it feels like a good day. If it feels lonely, late, cold, stuck or sad, re-brief it, however well it fits the chapter. Before judging, open the three rejected images in `references/images.md`: each looked fine at first.
- **Crop:** place the actual image in its frame and keep the details that explain the chapter; reframe approved art rather than cropping its meaning off. A photo is framed around its marked subject (Photographs).
- **Cover at thumbnail size:** the title reads first. If the illustration pulls the eye first, remove competing objects and busy, high-contrast detail before touching the type.
- **Opener at thumbnail size:** the subject reads and belongs to the chapter. At page size: the full headline has contrast, the grain survives, the edges crop cleanly.
- **Resolution:** at least 2550 px across a full-width placement (300 ppi on a 612 pt page). Smaller images print soft.
- Never an image on an article page: the exhibit is the picture. Never draw illustrations in code: they read as machine-made (the kit's shapes for company guides are shapes, not illustrations).

## Review

Render every page of the exported PDF. Open the page proofs in `references/images.md` first: they show a correct cover, opener, article, "Take action" list and back cover.

**At thumbnail size**, read consecutive pages: the transitions between chapters, the rhythm of quiet and dense pages, white reading pages against the chapter colours, one main use of colour per page.

**At page size**, walk every page:
1. **Subtract.** For each badge, icon, rule, caption, container and word, ask what breaks if it is gone. If nothing breaks, delete it. Walk the page again after deleting: an element that survived the first walk often only balanced something you removed.
2. **Roles.** Every title has the role's style, and every size on the page is in the type table.
3. **Rails.** Overlay the rails on the contents page, a page with an exhibit and the checklist, and check every repeated role against them. Remove the guides from the exported proof.
4. **Tables and charts.** Trace one comparison across a row, and each numeric heading down to its first and last value. Check one chart's scale and units: measure one bar against its value, check that a stacked row's parts add up to its total, and that no colour carries a meaning the words do not.
5. **Hierarchy.** On each page the reader meets the question, then the answer, then the detail.
6. **Proof.** Every number, award, quote and survey result traces to the content with its citation. Never fill a slot with an invented figure, testimonial or logo; leave it empty and ask.
7. **Links.** Contents links, page numbers, citations and the destination of the whole button rectangle. With a QR code: ask the user to scan the proof on screen with their phone before the guide goes out (light-on-dark codes scan in phone cameras, but some older scanner apps read only dark-on-light).
8. **Last look.** What here would make a designer suspect a machine made it? Fix it and look again.

After any layout change, render and review the affected pages again. For a Figma review, give each page its own named, high-resolution proof, in reading order.

## Copy and links

- The content's words, as approved. Sentence case for headings; keep the content's punctuation.
- Text links are black and underlined (design decision, December 2026), in body copy, notes, sources and disclosures alike: on paper and on screen the underline is what tells a link from text. Contents entries, "In this chapter" rows and buttons carry no underline: their place on the page already says they are links. Only the primary action is a button.
- Cross-references use the topic name or a page link computed from the final sequence.

## Never

- Never change approved copy, and never ship a proposed line unmarked.
- Never cut copy to make room: split the page.
- Never change a type size, leading or gap to make one page fit.
- Never more than one exhibit or one button on a page.
- Never generate or place a picture for a city guide before the user has answered the photo request, and generate one only after the user said generated illustrations are fine (`GUIDE.generatedOK`): illustrations, never a photo-like picture. Never call a guide a topic guide to skip the question.
- Never a photograph or a generated illustration in a company guide: its pictures are the kit's shapes.
- Never an image whose source the user cannot name, a recognisable face (except the byline photo the copy supplies of the person named), or an illustration drawn in code (the kit's shapes for company guides aren't illustrations).
- Never palette-coloured text on a reading page, or a dark chapter opener.
- Never one of Datalign's awards without its laurel branches on both sides.
