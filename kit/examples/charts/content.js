/* Chart sample: the regression test renders it so every chart the kit draws (bars, stacked bars, grouped bars) the
   meeting checklist page and the bylines are checked page by page. SAMPLE COPY ONLY, written for the test: not approved copy, not financial advice. Every chart
   is drawn from the number given with its printed value (n); the render stops if the two disagree. */

const GUIDE = {
  kind: "topic",
  series: "The Datalign Financial Guide",
  title: "Chart sample",
  coverTitle: "Chart sample",
  parts: [{ n: 1, title: "Charts", desc: "Bars, stacked bars and grouped bars." }],
};

GUIDE.sequence = [
  { type: "topic", id: "bars", part: 1, headline: "Bars, one per amount", body: [
    "A sample household receives $80,000 in a year from four sources. Salary is the largest, so its bar takes the accent.",
    { type: "exhibit", blocks: [{ type: "bars", items: [
      { label: "Salary", v: "$52,000", n: 52000, answer: true },
      { label: "Rental income", v: "$16,000", n: 16000 },
      { label: "Dividends", v: "$8,000", n: 8000 },
      { label: "Interest on savings", v: "$4,000", n: 4000 },
    ] }], note: "Sample data for the kit's test." },
    "Every bar starts at zero on one scale, and each value sits just past its bar.",
  ] },

  { type: "topic", id: "stack", part: 1, headline: "Stacked bars, one per state", body: [
    "A sample portfolio before and after one fund halves. A part too narrow for its name carries it just above, and the part that is gone is an outline.",
    { type: "exhibit", caption: "A 50% fall in one fund, in an $820,000 portfolio", blocks: [{ type: "stack", rows: [
      { label: "Before", total: "$820K", parts: [
        { name: "One fund", v: "$300K", n: 300000, accent: true }, { name: "Everything else", v: "$500K", n: 500000 }, { name: "Cash", v: "$20K", n: 20000 },
      ] },
      { label: "After", total: "$670K", parts: [
        { v: "$150K", n: 150000, accent: true }, { v: "$500K", n: 500000 }, { v: "$20K", n: 20000 }, { v: "-$150K", n: 150000, gone: true },
      ] },
    ] }], note: "Sample data for the kit's test." },
    "Both rows share one scale, so the smaller total is the shorter bar.",
  ] },

  { type: "topic", id: "groups", part: 1, headline: "Grouped bars", body: [
    "Three sample amounts grow for 20 years at 4% and at 7% a year.",
    { type: "exhibit", blocks: [{ type: "gbars", series: ["4%", "7%"], groups: [
      { label: "$10,000 saved", bars: [{ v: "$21.9K", n: 1e4 * 1.04 ** 20 }, { v: "$38.7K", n: 1e4 * 1.07 ** 20, answer: true }] },
      { label: "$20,000 saved", bars: [{ v: "$43.8K", n: 2e4 * 1.04 ** 20 }, { v: "$77.4K", n: 2e4 * 1.07 ** 20, answer: true }] },
      { label: "$50,000 saved", bars: [{ v: "$109.6K", n: 5e4 * 1.04 ** 20 }, { v: "$193.5K", n: 5e4 * 1.07 ** 20, answer: true }] },
    ] }], note: "Sample data for the kit's test: drawn from the stated rates, checked against the printed values." },
    "Each bar carries its rate and its value, so the chart needs no axis or legend.",
  ] },

  { type: "topic", id: "track", part: 1, headline: "A share of a whole", body: [
    "A sample portfolio holds less of one fund after a sale. The track draws the whole portfolio behind each share.",
    { type: "exhibit", blocks: [{ type: "bars", max: 100, track: true, items: [
      { label: "Before the sale", v: "40%", n: 40, txt: "of the portfolio" },
      { label: "After the sale", v: "about 25%", n: 24.6, txt: "of the portfolio", answer: true },
    ] }], note: "Sample data for the kit's test." },
  ] },

  { type: "topic", id: "meeting", part: 1, headline: "A checklist to take to a meeting",
    lede: "Sample questions for the kit's test. A checklist the reader brings to a meeting stays on one page with its headline whenever it fits, so it prints as one sheet.",
    blocks: [
      { type: "checklist", page: true, label: "Meeting checklist", items: [
        { txt: "What would you want to know about my finances before our first meeting?" },
        { txt: "How do you work with clients whose income changes from year to year?" },
        { txt: "How are you paid, and what would I pay in total?<div class=\"r-note\">A clarification sits directly under the question it answers.</div>" },
        { txt: "How often would we review the plan together?" },
        { txt: "Who else on your team would I work with?" },
      ] },
    ] },

  { type: "topic", id: "bylines", part: 1, headline: "Who made this sample", body: [
    "Sample copy for the kit's test: a team with the Datalign mark, and a reviewer without a photo.",
    { type: "byline", items: [
      { lab: "Created by", name: "The sample team", txt: "Written for the kit's regression test.", mark: true },
      { lab: "Reviewed by", name: "A reviewer", txt: "Their role, as the copy gives it." },
    ] },
  ] },
];
