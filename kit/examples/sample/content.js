/* Sample guide: the installer renders it to check that the kit works on this computer.
   SAMPLE COPY ONLY, written for the check: not approved copy, not financial advice. The cover and opener pictures were
   generated in Figma for Datalign. Expected result: 7 pages, nothing overflowing, all fonts embedded as TrueType. */

const GUIDE = {
  kind: "topic",
  series: "The Datalign Financial Guide",
  title: "Sample guide",
  coverTitle: "Sample guide",
  subtitle: "A short guide the installer renders to check that the kit works",
  coverArt4: "images/cover.jpg",
  coverArtEdge: "hard",
  openerArtFade: true,   // the opener's art was briefed with a flat field-coloured top
  parts: [
    { n: 1, title: "Start an emergency fund", desc: "How a small monthly amount becomes a cushion for surprises.",
      art4: { src: "images/opener.jpg" } },
  ],
};

GUIDE.sequence = [
  { type: "cover" },
  { type: "contents" },
  { type: "opener", part: 1 },
  { type: "topic", id: "fund", part: 1, headline: "How much should you set aside each month?", body: [
    "An emergency fund is money kept apart for the bills nobody plans for: a car repair, a boiler, a few weeks between jobs. Small amounts added every month build it faster than most people expect.",
    "The example below shows one year of saving a fixed amount. It is an illustration only and leaves out interest.",
    { type: "exhibit", caption: "Saving a fixed amount each month, before interest",
      blocks: [{ type: "figs", items: [
        { lab: "Each month", val: "$250" },
        { lab: "After 12 months", val: "$3,000", answer: true },
      ] }],
      note: "Illustration only: $250 × 12 months. Interest and taxes are left out." },
    "Once the fund covers a few hundred dollars of surprises, keep going until it covers several months of essential spending.",
    { type: "checklist", label: "Take action", items: [
      { h: "Pick an amount you can keep up.", txt: "A smaller amount every month beats a larger one you stop after two months." },
      { h: "Keep it separate.", txt: "A separate savings account makes the fund easy to see and harder to spend by accident." },
    ] },
  ] },
  { type: "disclosures", title: "Important information", paras: [
    "This sample guide exists to test the Datalign guide kit. Its text is not approved copy and is not financial advice.",
  ] },
  { type: "back", headline: "The kit works", text: "If you can read this page in the rendered PDF, the install check passed." },
];
