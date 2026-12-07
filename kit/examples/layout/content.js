/* Layout sample: the regression test renders it so the kit's page-making is checked page by page: a front-matter page
   (the logo alone in the running head), figures stacked in rows, an article that runs on overleaf with its source note,
   page references outside paragraphs ([[page:id]], [[last:id]]), the in-article button, disclosures that run on overleaf,
   and a back-cover headline longer than six words. SAMPLE COPY ONLY, written for the test: not approved copy, not
   financial advice. */

const GUIDE = {
  kind: "topic",
  series: "The Datalign Financial Guide",
  title: "Layout sample",
  coverTitle: "Layout sample",
  ctaLabel: "Get matched with an advisor",
  ctaUrl: "https://match.datalignadvisory.com",
  parts: [
    { n: 1, title: "Keeping a budget", desc: "A sample chapter that runs on over several pages." },
    { n: 2, title: "Working with an advisor", desc: "A sample chapter with the guide's one in-article button." },
  ],
};

GUIDE.sequence = [
  // front matter: no part, so the running head carries the logo alone
  { type: "topic", id: "welcome", headline: "Welcome to the layout sample", body: [
    "This page stands before the first chapter, so its running head carries the Datalign logo without a chapter name. The two figures below sit in one column, so they stack in rows, 24 pt apart.",
    { type: "exhibit", caption: "A sample household, before and after one year of budgeting",
      blocks: [{ type: "figs", cols: 1, items: [
        { lab: "Spending each month, before", val: "$4,200", txt: "From twelve months of sample statements" },
        { lab: "Spending each month, after", val: "$3,900", txt: "Sample figures only: see the note on page [[page:disclosures]]", answer: true },
      ] }] },
    "The article on page [[page:budget]] runs on overleaf; its last page is page [[last:budget]].",
  ] },
  // an article longer than a page, with no question in its headline: it runs on between paragraphs, and its source note
  // takes the paragraph before it along
  { type: "topic", id: "budget", part: 1, headline: "Why a written budget helps", body: [
    "A budget is a plan for the money that comes in and goes out each month. Writing it down turns a vague sense of where the money goes into numbers that can be checked against the bank statements.",
    "Most sample households find their first written budget surprising. Small regular costs add up, and a few large yearly bills are easy to forget until they arrive.",
    "Start with the money that comes in: pay after tax, and any regular income from other sources. Use what actually arrives in the account, not the salary before deductions.",
    "Then list the regular costs that hardly change from month to month: housing, insurance, loan payments and subscriptions. These are the easiest lines to write down.",
    "Next come the costs that change with the month: food, fuel, utilities and everyday shopping. Three months of statements give a fair average for each of them.",
    "Yearly and occasional bills come last: car repairs, gifts, travel and renewals. Divide each one by twelve and set that amount aside every month, so the bill finds the money waiting.",
    { type: "sub", text: "Keeping it up" },
    "A budget works when it is reviewed. Ten minutes at the start of each month is enough to compare the plan with what happened and adjust the next month's figures.",
    "Lines that are over budget every month are a sign that the plan, not the household, is wrong. Change the figure to match reality, then decide whether to cut elsewhere.",
    "Lines that are under budget free up money for the goals the household cares about most, from an emergency fund to paying down a loan faster.",
    "The aim is not to track every coffee. It is to know, each month, that the money is going where the household meant it to go.",
    "A shared budget also helps a couple or a family talk about money with the same numbers in front of them, which makes decisions easier to agree on.",
    "Over a year, the record of monthly budgets shows how spending changes with the seasons and where the plan should change next year.",
    { type: "sources", items: [
      { n: 1, html: "Sample source note for the test. The method above is summarised again on page [[page:advisor]]." },
    ] },
  ] },
  // the in-article button: the one filled button on its page, where the reader is ready to act
  { type: "topic", id: "advisor", part: 2, headline: "When to bring in an advisor", body: [
    "A budget organises the money of one household. When the questions grow to taxes, investments or retirement, a financial advisor can look at the whole picture with you.",
    "Sample sentence for the test: a real guide says here how its matching service works, and its disclosures, here on page [[page:disclosures]], say how that service is paid.",
    { type: "button", label: "Get matched with an advisor" },
  ] },
  // disclosures longer than a page run on overleaf between paragraphs, under the same heading
  { type: "disclosures", title: "Disclosures", paras: [
    "This layout sample exists to test the Datalign guide kit. Its text is sample copy written for the test: it is not approved copy, it is not financial advice, and its figures describe no real household.",
    "The examples on pages [[page:welcome]] to [[last:budget]] are illustrations only. They use rounded sample figures, leave out taxes, interest and inflation, and should not be relied on for any decision.",
    "Sample paragraph one. A real guide's disclosures are the communications team's approved text, placed in full and in the order given. The kit sets them in white on the theme's darkest colour.",
    "Sample paragraph two. When the text is longer than one page, the kit runs it on overleaf between paragraphs, never inside one, and repeats the heading at the top of the next page.",
    "Sample paragraph three. Nothing here is cut, shortened or reworded to fit: the page count grows instead, because every word of a disclosure is there for a reason.",
    "Sample paragraph four. A page reference inside the disclosures works like one anywhere else in the copy: the kit works out the real page number after the last layout and links it.",
    "Sample paragraph five. Past performance does not guarantee future results. Investing involves risk, including the possible loss of principal. This sentence is sample wording of the kind real disclosures carry.",
    "Sample paragraph six. Advisors in a matching service are independent of the service. Any fees an advisor charges are agreed between the advisor and the client, and this sample describes no real arrangement.",
    "Sample paragraph seven. Tax rules change and depend on each person's situation. A real guide would point readers to a qualified tax professional; this sample only shows how such a paragraph is set.",
    "Sample paragraph eight. Information in a guide is current as of its date of publication and may change afterwards. Each guide carries its own date on the cover or in its disclosures.",
    "Sample paragraph nine. Links in a guide open the source named in the text. The kit keeps the copy's own addresses, including any tracking codes, exactly as the copy gives them.",
    "Sample paragraph ten. Trademarks belong to their owners. Names of firms, products and indexes in a real guide appear only as the approved copy writes them.",
    "Sample paragraph eleven. This paragraph and the ones around it make the text long enough to run onto a second page, so the regression test checks that the run-on keeps the heading and the type.",
    "Sample paragraph twelve. A disclosure page has no running head: the white type on the dark page and the heading say what it is, and the folio keeps its place at the foot.",
    "Sample paragraph thirteen. The last paragraph ends the disclosures. The back cover follows, with the contact lines, the button and, when the user asked for it, the QR code.",
    "Sample paragraph fourteen. Readers who want to talk to a person can use the button on the back cover or scan the code beside it; both open the same form.",
    "Sample paragraph fifteen. For questions about this sample, contact the design team that maintains the kit.",
  ] },
  { type: "back", headline: "Questions about your money? An advisor can help you plan.", text: "Sample back-cover text: a real guide gives the copy's own contact lines here.", button: "Get matched", qr: true },
];
