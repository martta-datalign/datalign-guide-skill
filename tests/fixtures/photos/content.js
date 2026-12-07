// Test fixture (not an example to copy): synthetic "photographs" whose main subject sits at a known place, to check that
// the kit frames each photo around its subject, and the awards block with its laurel branches. All copy is placeholder.
const GUIDE = {
  kind: "company",
  series: "Test fixture",
  title: "Photo framing",
  coverTitle: "Photos framed around their subject",
  subtitle: "Placeholder lead for the cover of a company guide set in San Francisco.",
  ctaLabel: "Find an advisor",
  ctaUrl: "https://example.com",
  // the subject (the row of houses) sits right of the photo's centre: a centred crop would cut it
  coverPhoto: { src: "images/cover.jpg", subject: [0.60, 0.64, 0.92, 0.86], credit: "Synthetic test image" },
  parts: [
    // a panorama wider than the band, its subject (the boat) right of centre
    { n: 1, title: "Framing an opener", desc: "Placeholder lead for the opener.", art4: { src: "images/opener.jpg", subject: [0.55, 0.30, 0.80, 0.75], credit: "Synthetic test image" } },
  ],
  sequence: [
    { type: "cover" },
    { type: "opener", part: 1 },
    { type: "topic", id: "awards", part: 1, headline: "Awards keep their laurels", body: [
      "Placeholder paragraph before two awards.",
      { type: "awards", items: [
        { title: "Platform of the Year", lines: ["2026 Example Awards", "Datalign Advisory"] },
        { title: "Industry Awards Finalist", lines: ["2026 Example Industry Awards", "Datalign Advisory"] },
      ] },
      "Placeholder paragraph before three awards.",
      { type: "awards", items: [
        { title: "Platform of the Year", lines: ["2026 Example Awards", "Datalign Advisory"] },
        { title: "Finalist", lines: ["2026 Example Awards", "Datalign Advisory"] },
        { title: "Best Advisor Match", lines: ["2025 Example Awards", "Datalign Advisory"] },
      ] },
    ] },
  ],
  PROPOSED: [],
};
