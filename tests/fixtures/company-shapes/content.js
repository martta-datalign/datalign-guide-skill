// Test fixture (not an example to copy): a company guide whose pictures are shapes from one family (lines), on the
// dark cover, to check the company-guide checks pass for a guide that follows the rules.
// A fictional company; all copy is placeholder.
const GUIDE = {
  kind: "company",
  coverTitle: "Quillmoor AI’s IPO:<br>What Comes Next",
  subtitle: "Placeholder lead for the cover of a guide for the employees of a fictional company about to list.",
  ctaLabel: "Find an advisor",
  ctaUrl: "https://example.com",
  coverMeta: "DATALIGN.COM",
  coverShapes: "routes",
  coverAwards: [
    { title: "Platform of the Year", lines: ["2026 Example Awards", "Datalign Advisory"] },
    { title: "Industry Awards Finalist", lines: ["2026 Example Industry Awards", "Datalign Advisory"] },
  ],
  parts: [
    { n: 1, title: "Shape: stepRoute", lead: "Placeholder lead for the chapter.", art4: { shape: "stepRoute" } },
    { n: 2, title: "Shape: turn", lead: "Placeholder lead for the chapter.", art4: { shape: "turn" } },
    { n: 3, title: "Shape: fourWays", lead: "Placeholder lead for the chapter.", art4: { shape: "fourWays" } },
    { n: 4, title: "Shape: arcTiles", lead: "Placeholder lead for the chapter.", art4: { shape: "arcTiles" } },
    { n: 5, title: "Shape: waves", lead: "Placeholder lead for the chapter.", art4: { shape: "waves" } },
    { n: 6, title: "Shape: twoCorners", lead: "Placeholder lead for the chapter.", art4: { shape: "twoCorners" } },
  ],
  sequence: [
    { type: "cover" },
    { type: "opener", part: 1 },
    { type: "opener", part: 2 },
    { type: "opener", part: 3 },
    { type: "opener", part: 4 },
    { type: "opener", part: 5 },
    { type: "opener", part: 6 },
  ],
  PROPOSED: [],
};
