/* {{TITLE}}: content for the Datalign guide kit.
   Paste the approved copy exactly as written. A line you had to write yourself (a missing chapter title, lead or button label)
   is marked // PROPOSED: <why> and listed in GUIDE.PROPOSED at the end. The format is in the skill: references/kit.md. */

const GUIDE = {
  kind: "",                     // "topic", "city" or "company": the kind you judged (skill, Process step 3); the render stops without it
  series: "The Datalign Financial Guide",
  title: "{{TITLE}}",
  coverTitle: "{{TITLE}}",
  subtitle: "",                 // the cover lead, from the copy
  ctaLabel: "", ctaUrl: "",     // the cover button, only when the copy has one

  // Topic guide: a generated illustration below the dark cover, with a clean top edge.
  // coverArt4: "images/cover.jpg", coverArtEdge: "hard",
  // City or company guide: the user's full-bleed photograph with the title in its sky (then run cover-contrast.mjs), with
  // its source as the user gave it. Each opener's photo carries one too: art4: { src, credit }.
  // coverPhoto: { src: "images/cover.jpg", pos: "center top", credit: "Photographer / Unsplash" },
  // Company guide with no photographs, after the user said yes to generated illustrations: their words and the date.
  // generatedOK: "",

  parts: [
    { n: 1, title: "", desc: "" },   // add art4: { src: "images/part-1.jpg" } once the picture is in images/
  ],
};

GUIDE.sequence = [
  { type: "cover" },
  { type: "contents" },

  { type: "opener", part: 1 },
  { type: "topic", id: "article-1", part: 1, headline: "", body: [
    "The article's first paragraph, exactly as approved.",
  ] },

  { type: "disclosures", title: "Important information", paras: [""] },
  { type: "back", headline: "", text: "" },
];

GUIDE.PROPOSED = [];
