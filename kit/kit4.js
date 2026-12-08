/* Datalign guide system: v4 page builder for the merged skill (skill/datalign-guide-merged/SKILL.md).
   A guide is data; the kit owns every page and block type. Copy is placed exactly as given. */

const K = (() => {
  const logo = (cls = "logo") => `<span class="${cls}">${window.LOGO_MONO}</span>`;
  let G = null, pageNo = 0;
  const pages = [], ids = {}, pageIds = new Set();
  const pad = (n) => String(n).padStart(2, "0");
  // the kit's checks: each message once, and any message stops the render
  const errs = new Set();
  const say = (msg) => { if (!errs.has(msg)) { errs.add(msg); console.error(msg); } };

  // folio: "foot" (bottom right), "top" (upper right, for pages whose image reaches the bottom), or none.
  // rh: the running head of a reading page, the logo with the chapter name ("" for front matter: the logo alone)
  function shell({ id, cls = "", style = "", rh = null, folio = "foot", inner }) {
    pageNo += 1;
    if (id) { ids[id] = pageNo; pageIds.add(id); }
    const rhHtml = rh !== null ? `<div class="rh">${logo()}<span class="ch">${rh}</span></div>` : "";
    const f = folio === "foot" ? `<div class="ft">${pad(pageNo)}</div>` : folio === "top" ? `<div class="folio-top">${pad(pageNo)}</div>` : "";
    pages.push(`<section class="page ${cls}" style="${style}" id="pg-${pageNo}" data-page="${pageNo}">${rhHtml}${inner}${f}</section>`);
  }
  const chapter = (n) => { const p = G.parts.find((x) => x.n === n); return p ? p.title : ""; };
  const sources = (list) => !list || !list.length ? "" :
    `<ol class="sources r-note">${list.map((s, i) => { const n = s.n || (list.length > 1 ? i + 1 : ""); return `<li>${n ? `<span>${n}.</span>` : ""}<span>${s.html || s}</span></li>`; }).join("")}</ol>`; // a source may be {n, html}: n is the footnote number the body uses
  const paras = (l, cls) => !l ? "" : (Array.isArray(l) ? l : [l]).map((x) => `<p class="r-body measure ${cls || ""}">${x}</p>`).join("");
  // the lead: the content's first paragraph(s), as written
  const lede = (l) => !l ? "" : (Array.isArray(l) ? l : [l]).map((x, i) => `<p class="r-body measure ${i ? "" : "lead"}">${x}</p>`).join("");
  const takeaway = (t) => !t ? "" : `<p class="r-body measure takeaway">${t.lead}${t.rest ? ` ${t.rest}` : ""}</p>`;
  // the copy's edition or date line ("U.S. edition / December 2026"): upper right on the cover, opposite the logo
  const coverMeta = () => G.coverMeta ? `<span class="cv-meta">${G.coverMeta}</span>` : "";
  // a page the copy cites ("page 5") is written [[page:<id>]], or [[last:<id>]] for the last page of an article (a range,
  // "pages 12–[[last:gifts]]"), anywhere in the copy: in every render it becomes the real page number, linked, because
  // pages move when articles split. A reference the kit can't place stops the render (finalChecks)
  const lastPage = (id) => Math.max(0, ...Object.keys(ids).filter((k) => k === id || (k.startsWith(id) && /^-[b-z]$/.test(k.slice(id.length)))).map((k) => ids[k]));
  function resolveRefs(root) {
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const hits = [];
    while (walk.nextNode()) if (/\[\[(page|last):/.test(walk.currentNode.nodeValue)) hits.push(walk.currentNode);
    hits.forEach((t) => {
      const span = document.createElement("span");
      span.innerHTML = t.nodeValue.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/\[\[(page|last):([\w-]+)\]\]/g, (m, kind, id) => {
        const n = kind === "page" ? ids[id] : lastPage(id);
        return n ? `<a class="pref" href="#pg-${n}">${n}</a>` : m;
      });
      t.replaceWith(...span.childNodes);
    });
  }
  const cta = (c) => c ? `<p class="r-body measure takeaway"><a class="semi" href="${G.ctaUrl}">${c}</a></p>` : "";
  // a source note never sits alone on a page: the unit before it gets "kn" (keep with next), so it moves overleaf too
  const keepNext = (html) => html.replace(/class="([^"]*)"/, (m, c) => (/\bkn\b/.test(c) ? m : `class="${c} kn"`));

  // a question page: Bricolage for six words or fewer; a quotation or a longer question in Work Sans Semibold
  const qText = (html, quote) => {
    const words = html.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length;
    return `<h2 class="${quote || words > 6 ? "r-quote" : "r-display"} measure">${html}</h2>`;
  };

  // a negative amount takes a true minus sign (−), not a hyphen; the content's figures are otherwise untouched
  // the QR code to the Datalign form (design decision, December 2026): one fixed code, drawn as vector modules so it
  // prints sharp and takes whatever colour contrasts with the back cover (fitBackQR)
  const QR = {
    url: "https://match.datalignadvisory.com",
    // the line right below the code (design decision, December 2026): a call to action in plain text, never a button;
    // the copy's own wording replaces it (back page qrCaption)
    caption: "Scan to get matched with an advisor.",
    rows: [
      "111111101110001100111101101111111",
      "100000101111010011000110101000001",
      "101110101111101010000101101011101",
      "101110100110000000000011101011101",
      "101110100000101000000101001011101",
      "100000101011010100111110001000001",
      "111111101010101010101010101111111",
      "000000001010011000101101100000000",
      "001110101000110001000010111100111",
      "011110011000110011001011011000101",
      "100111110000101100110010000101110",
      "101000011110110000111110111001110",
      "111111101010001101101010110010011",
      "110000001000101010100001001000101",
      "100111101010000100010010110111010",
      "111001001011010010101111011101101",
      "110110100110110111110001010110000",
      "010111011001000000110101101000011",
      "011001100011000010111100001000110",
      "001111010000100101100111110111110",
      "111111101110010011110010100111001",
      "101111011100111000011111001000101",
      "100100111011000010001010100101110",
      "100101000100101101100101000001100",
      "101000101110110001001011111111010",
      "000000001110000111110000100011001",
      "111111100100101010101111101010110",
      "100000100110001111011111100011111",
      "101110101010100001010100111110011",
      "101110101001001110101100010011001",
      "101110101011000111010011011001000",
      "100000100001111100100100001101100",
      "111111100001011100100010100001010",
    ],
  };
  const qrSvg = () => {
    let d = "";
    QR.rows.forEach((row, y) => row.replace(/1+/g, (run, x) => { d += `M${x} ${y}h${run.length}v1h-${run.length}z`; return run; }));
    return `<svg viewBox="0 0 ${QR.rows.length} ${QR.rows.length}" shape-rendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="${d}"/></svg>`;
  };
  const minus = (v) => String(v).replace(/^-(?=[$£€\d])/, "\u2212");

  // charts: every mark carries its printed value (v) and the number it is drawn from (n), so fitCharts can size it and
  // checkCharts can stop the render when the two disagree
  const attr = (s) => String(s).replace(/<[^>]+>/g, "").replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  const mark = (x, label) => `data-n="${x.n}" data-v="${attr(x.v)}" data-label="${attr(label)}"${x.gone ? ' data-gone="1"' : ""}`;
  // a printed value read back as a number, with the half-unit its rounding allows: "$1.2M" is 1,200,000 ± 50,000,
  // "about 19%" is 19 ± 0.5
  const parseV = (v) => {
    const s = String(v).replace(/<[^>]+>/g, "").replace(/−/g, "-").replace(/,/g, "");
    const m = s.match(/(-?)\s*[$£€]?\s*(\d+(?:\.\d+)?)\s*([KMB%])?/i);
    if (!m) return null;
    const mult = { k: 1e3, m: 1e6, b: 1e9 }[(m[3] || "").toLowerCase()] || 1;
    const dec = (m[2].split(".")[1] || "").length;
    return { val: (m[1] ? -1 : 1) * Number(m[2]) * mult, tol: 0.5 * 10 ** -dec * mult };
  };

  /* ------------------------------ blocks ------------------------------ */
  const B = {
    // hero figures (size "s": supporting figures): label above in Semibold 12, the figure, a caption below in 12.
    // With fewer columns than figures (cols), they stack in rows 24 pt apart; each row shares one baseline
    figs: (b) => {
      const cols = b.cols || b.items.length;
      const row = (items) => `<div class="figs" style="grid-template-columns:repeat(${cols}, ${b.items.length === 1 ? "var(--measure)" : b.items.length === 2 ? "325.333px" : "208px"})">${items.map((f) =>
        `<div class="fig">${f.lab ? `<div class="lab r-label">${f.lab}</div>` : ""}<div class="val ${b.size === "s" ? "r-figure-s" : "r-figure"} ${f.answer ? "answer" : ""}">${minus(f.val)}</div>${f.txt ? `<div class="txt r-small ${f.answer && f.lab ? "answer-cap" : ""}">${f.txt}</div>` : ""}</div>`).join("")}</div>`;
      if (cols >= b.items.length) return row(b.items);
      const rows = [];
      for (let i = 0; i < b.items.length; i += cols) rows.push(row(b.items.slice(i, i + cols)));
      return `<div class="figs-rows">${rows.join("")}</div>`;
    },
    ledger: (b) => `<div class="ledger r-body">${b.rows.map((r) => `<div class="r ${r.kind || ""} ${r.accent ? "accent" : ""}"><span class="k">${r.k}${r.small ? `<small>${r.small}</small>` : ""}</span><span class="v">${minus(r.v)}</span></div>`).join("")}</div>`,
    // options compared on one number: a two-column table, the numbers on one right edge
    rows: (b) => `<table class="tb rows">${b.hd ? `<thead><tr class="hd"><th></th><th class="num">${b.hd}</th></tr></thead>` : ""}<tbody>${b.rows.map((r) =>
      `<tr><td>${r.k ? `${r.k} ` : ""}${r.name}${r.sub ? `<span class="dim">${r.sub}</span>` : ""}</td><td class="num ${r.answer ? "em" : ""}">${r.v}</td></tr>`).join("")}</tbody></table>`,
    table: (b) => `<table class="tb ${b.widths ? "fixed" : ""}">${b.head ? `<thead>${b.over ? `<tr class="over"><th></th><th colspan="${b.over.span}">${b.over.text}</th></tr>` : ""}<tr>${b.head.map((h, i) => `<th style="${b.widths ? `width:${b.widths[i]}px;` : ""}" class="${b.right && b.right.includes(i) ? "num" : ""}">${h}</th>`).join("")}</tr></thead>` : `<colgroup>${(b.widths || []).map((w) => `<col style="width:${w}px">`).join("")}</colgroup>`}<tbody>
      ${b.rows.map((row, ri) => `<tr class="${b.total && ri === b.rows.length - 1 ? "total" : ""}">${row.map((c, i) => `<td class="${i === 0 && b.rowh ? "rowh" : ""} ${b.right && b.right.includes(i) ? "num" : ""} ${b.em && b.em.includes(i) ? "em" : ""}">${String(c).split("<br>").map((x) => `<div class="entry">${x}</div>`).join("")}</td>`).join("")}</tr>`).join("")}</tbody></table>`,
    text: (b) => `<div class="text">${b.paras.map((x) => `<p class="r-body measure">${x}</p>`).join("")}</div>`,
    steps: (b) => `<ol class="steps">${b.items.map((x, i) => `<li class="r-body"><span>${i + 1}</span><div>${x.h ? `<div class="h">${x.h}</div>` : ""}<div>${x.txt}</div></div></li>`).join("")}</ol>`,
    list: (b) => `<div>${b.intro ? `<p class="r-body lst-intro">${b.intro}</p>` : ""}<ul class="lst">${b.items.map((x) => `<li class="r-body"><span>–</span><span>${x}</span></li>`).join("")}</ul></div>`,
    // columns of items under a numbered heading (a framework laid out step by step); no row rules, because rows do not line up in meaning
    columns: (b) => `<div class="cols3${b.cols.length === 2 ? " cols2" : ""}">${b.cols.map((c) => `<div class="col">${c.k ? `<div class="col-k r-label">${c.k}</div>` : ""}${c.title ? `<div class="col-t">${c.title}</div>` : ""}${c.items.map((it) => `<div class="ci"><div class="ci-h">${it.h}</div>${it.sub ? `<div class="ci-s">${it.sub}</div>` : ""}${it.txt ? `<div class="ci-p">${it.txt}</div>` : ""}${(it.bullets || []).map((x) => `<div class="ci-b">${x}</div>`).join("")}</div>`).join("")}</div>`).join("")}</div>`,
    callout: (b) => `<p class="callout measure">${b.text}</p>`,
    // a note that qualifies the paragraph above it (a model's assumptions), in the notes style
    note: (b) => `<p class="r-note measure">${b.text}</p>`,
    // the page's one filled button, where the reader is ready to act (skill, Pages: "Primary action"); the copy's own
    // address, else the guide's ctaUrl
    button: (b) => `<div class="act"><a class="btn btn-accent" href="${b.url || G.ctaUrl}">${b.label}</a></div>`,
    // a subhead inside an article (the content's own third-level heading)
    sub: (b) => `<h3 class="r-body sub measure">${b.text}</h3>`,
    // "Take action": the content's label, then boxes to tick, each with its bold first sentence
    checklist: (b) => `<div class="ck${b.page ? " meeting" : ""}">${b.label ? `<div class="ck-h r-label">${b.label}</div>` : ""}<ul>${b.items.map((x) => `<li class="r-body"><span class="box"></span><div>${x.h ? `<b>${x.h}</b> ` : ""}${x.txt || ""}</div></li>`).join("")}</ul></div>`,
    // questions to answer by ticking an option
    questions: (b) => `<ol class="qs">${b.items.map((x, i) => `<li class="r-body"><span>${i + 1}.</span><div>${x.q}<div class="opts">${x.options.map((o) => `<span class="opt"><span class="box"></span>${o}</span>`).join("")}</div></div></li>`).join("")}</ol>`,
    // a line chart: values sit at the ends of their lines; the answer line takes the accent
    line: (b) => {
      const W = 677.333, H = b.height || 344, L = 76, R = 200, T = 30, Bm = 56;
      const pw = W - L - R, ph = H - T - Bm;
      const X = (x) => L + (x / b.xMax) * pw, Y = (y) => T + ph - (y / b.yMax) * ph;
      const grid = b.yTicks.map((t) => `<line x1="${L}" x2="${L + pw}" y1="${Y(t)}" y2="${Y(t)}" stroke="var(--rule)" stroke-width="1"/><text x="${L - 10}" y="${Y(t) + 4.5}" text-anchor="end" class="ax">${b.yFmt ? b.yFmt(t) : t.toLocaleString("en-US")}</text>`).join("");
      const xt = b.xTicks.map((t) => `<text x="${X(t)}" y="${T + ph + 22}" text-anchor="middle" class="ax">${t}</text>`).join("");
      const lines = b.series.map((sr) => `<polyline fill="none" stroke="${sr.answer ? "var(--accent)" : "var(--text)"}" stroke-width="${sr.answer ? 3 : 1.5}" points="${sr.pts.map((v, i) => `${X(i * (b.step || 1)).toFixed(1)},${Y(v).toFixed(1)}`).join(" ")}"/>`).join("");
      const ends = b.series.map((sr) => { const y = Y(sr.pts[sr.pts.length - 1]); return `<text x="${L + pw + 12}" y="${y - 2}" class="endv${sr.answer ? " answer" : ""}">${sr.end}</text><text x="${L + pw + 12}" y="${y + 16}" class="endl">${sr.label}</text>`; }).join("");
      return `<div class="chart"><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${b.aria || ""}">${grid}${xt}${lines}${ends}<line x1="${L}" x2="${L + pw}" y1="${Y(0)}" y2="${Y(0)}" stroke="var(--text)" stroke-width="1"/><text x="${L + pw / 2}" y="${H - 6}" text-anchor="middle" class="axl">${b.xLabel}</text><text x="0" y="12" class="axl">${b.yLabel}</text></svg>${b.aside ? `<p class="chart-aside r-note">${b.aside}</p>` : ""}</div>`;
    },
    quote: (b) => `<div class="quote">${b.k ? `<div class="k r-label">${b.k}</div>` : ""}<p>${b.text}</p></div>`,
    // bylines (design decision, December 2026): who made the guide and who reviewed it, side by side on the two-column
    // grid: the label, the name (Semibold 14 / 22) and the role (12 / 16). A photo the copy supplies sits in a 40 pt circle
    // beside the name; a team carries the Datalign mark there instead
    byline: (b) => `<div class="byline">${b.items.map((x) => {
      const av = x.photo ? `<img class="by-a" src="${x.photo}" alt="">`
        : x.mark ? `<span class="by-a by-mark">${String(window.LOGO_MONO || "").replace(/viewBox="[^"]*"/, 'viewBox="0 0 22.6 22"')}</span>` : "";
      return `<div class="by-p${av ? "" : " bare"}">${av}<div class="by-t">${x.lab ? `<div class="r-label">${x.lab}</div>` : ""}<div class="by-n">${x.name}</div>${x.txt ? `<div class="r-small">${x.txt}</div>` : ""}</div></div>`;
    }).join("")}</div>`,
    // Datalign's awards (design decision, December 2026): each keeps its laurel branches on both sides, as Datalign shows
    // its awards everywhere. The award's name (Semibold 14 / 22) and the copy's lines under it (12 / 16) are centred
    // between the two branches; awards sit two to a row on the two-column grid, the left branch on the rail (three across
    // leave the name too little room between its branches)
    awards: (b) => {
      const branch = (side) => `<svg class="aw-l${side}" viewBox="0 0 15.7 41.5" aria-hidden="true"><path d="${window.LAUREL_PATH || ""}" fill="currentColor"/></svg>`;
      return `<div class="awards${b.items.length === 1 ? " aw-1" : ""}">${b.items.map((x) => `<div class="aw">${branch("")}<div class="aw-t"><div class="aw-n">${x.title}</div>${(x.lines || []).map((l) => `<div class="r-small">${l}</div>`).join("")}</div>${branch(" r")}</div>`).join("")}</div>`;
    },
    // charts (design decision, December 2026): drawn from the numbers the copy prints, on one scale from zero, every bar
    // and part named in words so no colour key is needed; fitCharts sets the lengths, checkCharts compares the numbers.
    // Bars, one per amount: the label on the left rail, the value just past the bar's end. With max and track, a light
    // track draws the whole (a share of 100%) and the values line up past it.
    bars: (b) => `<div class="bars${b.track ? " tracked" : ""}" data-max="${b.max || ""}">${b.items.map((x) => {
      const bar = `<span class="br-bar${x.answer ? " answer" : ""}" ${mark(x, x.label)}></span>`;
      return `<div class="br-row"><div class="br-l">${x.label}</div><div class="br-plot">${b.track ? `<span class="br-track">${bar}</span>` : bar}<span class="br-v">${x.v}${x.txt ? ` <span class="br-t">${x.txt}</span>` : ""}</span></div></div>`;
    }).join("")}</div>`,
    // stacked bars: one row per state on one scale, so a smaller total is a shorter bar; each part named inside (above
    // when too narrow); a part that is gone is an outline; the total at the right rail
    stack: (b) => `<div class="stack">${b.rows.map((r) => `<div class="st-row"><div class="st-l">${r.label || ""}</div><div class="st-plot">${r.parts.map((p) =>
      `<span class="st-part${p.accent ? " accent" : ""}${p.gone ? " gone" : ""}" ${mark(p, `${r.label || ""} ${p.name || p.v}`.trim())}><span class="st-t">${p.name ? `${p.name} ` : ""}${minus(p.v)}</span></span>`).join("")}</div><div class="st-total"${r.total ? ` data-v="${attr(r.total)}"` : ""}>${r.total || ""}</div></div>`).join("")}</div>`,
    // grouped bars: horizontal, one group per category: the group's label on the left rail, then one thin bar per series
    // with the series' name just before it and its value just past its end
    gbars: (b) => `<div class="gbars">${b.groups.map((g) => `<div class="gb-g"><div class="gb-l">${g.label}</div><div class="gb-bars">${g.bars.map((x, i) => {
      const sr = (b.series || [])[i] || "";
      return `<div class="gb-row"><span class="gb-s">${sr}</span><span class="gb-bar${x.answer ? " answer" : ""}" ${mark(x, `${g.label} ${sr}`.trim())}></span><span class="gb-v">${x.v}</span></div>`;
    }).join("")}</div></div>`).join("")}</div>`,
  };
  // no exhibit numbers or generic labels; a caption only when the content gives one that adds a unit, period or base
  // an exhibit that ends on a figure's caption, with no note after it (design decision, December 2026): the caption and the
  // text that follows are the same black regular type, so only space tells them apart; class cap-end gives it 64 pt
  const endsOnCaption = (e) => { const b = e.blocks[e.blocks.length - 1]; return !e.note && !!b && b.type === "figs" && b.items.some((f) => f.txt); };
  const exhibit = (e) => `<div class="ex${endsOnCaption(e) ? " cap-end" : ""}"${e.hold !== undefined ? ` data-hold="${e.hold === false ? 0 : e.hold}"` : ""}>
      ${e.label ? `<div class="fig-no r-label">${e.label}</div>` : ""}${e.caption ? `<div class="cap r-label">${e.caption}${e.sub ? `<span class="cap-sub">${e.sub}</span>` : ""}</div>` : ""}
      ${e.blocks.map((b) => `<div class="blk">${b.pair ? `<div style="display:grid;grid-template-columns:325.333px 325.333px;column-gap:var(--gut)">${b.pair.map((x) => `<div>${(x.stack || [x]).map((y, yi) => `<div style="${yi ? "margin-top:24px" : ""}">${B[y.type](y)}</div>`).join("")}</div>`).join("")}</div>` : B[b.type](b)}</div>`).join("")}
      ${e.note ? `<p class="ex-note r-note">${e.note}</p>` : ""}
    </div>`;
  // a table taller than a page breaks between rows (p.tcut); every piece repeats the heading row, the note ends the last
  const exhibitPieces = (p) => {
    const e = p.exhibit;
    if (!e) return [];
    const t = e.blocks.length === 1 && e.blocks[0].type === "table" ? e.blocks[0] : null;
    if (!t || !p.tcut || !p.tcut.length) return [exhibit(e)];
    const c = [0, ...p.tcut, t.rows.length], last = c.length - 2;
    return c.slice(0, -1).map((a, k) => exhibit({ ...e, caption: k ? "" : e.caption, note: k === last ? e.note : "",
      blocks: [{ ...t, total: k === last && t.total, rows: t.rows.slice(a, c[k + 1]) }] }).replace('<div class="ex"', `<div class="ex" data-from="${a}"`));
  };
  const exhibitPieces2 = (e) => {
    const b0 = e.blocks.length === 1 ? e.blocks[0] : null;
    if (!b0 || !e.cut || !e.cut.length || !["table", "columns"].includes(b0.type)) return [exhibit(e)];
    const n = b0.type === "table" ? b0.rows.length : Math.max(...b0.cols.map((c) => c.items.length));
    const c = [0, ...e.cut, n], last = c.length - 2;
    return c.slice(0, -1).map((a, k) => {
      const blk = b0.type === "table" ? { ...b0, total: k === last && b0.total, rows: b0.rows.slice(a, c[k + 1]) }
        : { ...b0, cols: b0.cols.map((col) => ({ ...col, items: col.items.slice(a, c[k + 1]) })) };
      return exhibit({ ...e, label: k ? "" : e.label, caption: k ? "" : e.caption, note: k === last ? e.note : "", blocks: [blk] }).replace('<div class="ex"', `<div class="ex" data-from="${a}"`);
    });
  };
  const blocks = (list) => list && list.length ? `<div class="blocks" style="margin-top:37.5px">${list.map((b) => `<div>${B[b.type](b)}</div>`).join("")}</div>` : "";

  // a picture's placement: a photograph marked with its main subject is framed around it after its pixels are known
  // (framePhotos); otherwise `pos` (a CSS object-position, for illustrations) or the frame's centre
  const isBox = (s) => Array.isArray(s) && s.length === 4 && s.every((v) => typeof v === "number" && v >= 0 && v <= 1) && s[0] < s[2] && s[1] < s[3];
  const photoAttrs = (ph, what) => (isBox(ph.subject) ? `data-subject="${ph.subject.join(",")}" data-what="${what}"` : `style="${ph.pos ? `object-position:${ph.pos}` : ""}"`);

  /* ------------------------------ pages ------------------------------ */
  const P = {
    cover() {
      // a company guide's cover (design decision, December 2026): the title block at the top, a band of shapes drawn from
      // the theme in the middle, the copy's awards with their laurels at the foot; the shape type sets the ground
      if (G.coverShapes) {
        const type = G.coverShapes, def = window.SHAPES && window.SHAPES.cover[type];
        shell({ id: "cover", cls: `cover shapes ${def ? def.ground : "light"}`, folio: "none", inner: `
          ${logo()}${coverMeta()}
          <div class="cv">
            ${G.series ? `<div class="series r-label">${G.series}</div>` : ""}
            <h1 class="r-cover">${G.coverTitle}</h1>
            ${G.subtitle ? `<p class="r-body lead">${G.subtitle}</p>` : ""}
            ${G.ctaLabel ? `<a class="btn" href="${G.ctaUrl}">${G.ctaLabel}</a>` : ""}
          </div>
          <div class="cv-shapes" data-shape="cover:${type}"></div>
          ${G.coverAwards ? B.awards({ items: G.coverAwards }) : ""}` });
        return;
      }
      // a city guide may open on a full-bleed photograph: the title sits in the photo's clean sky in black (check the contrast)
      if (G.coverPhoto) {
        const ph = G.coverPhoto;
        shell({ id: "cover", cls: `cover photo${ph.ink === "light" ? " light" : ""}`, folio: "none", inner: `
          <img class="cv-photo" src="${ph.src}" alt="" ${photoAttrs(ph, "The cover photograph")}>
          ${logo()}${coverMeta()}
          <div class="cv">
            <div class="series r-label">${G.series}</div>
            <h1 class="r-cover">${G.coverTitle}</h1>
            ${G.subtitle ? `<p class="r-body lead">${G.subtitle}</p>` : ""}
            ${G.ctaLabel ? `<a class="btn btn-accent" href="${G.ctaUrl}">${G.ctaLabel}</a>` : ""}
          </div>` });
        return;
      }
      shell({ id: "cover", cls: "cover", folio: "none", inner: `
        ${logo()}${coverMeta()}
        <div class="cv">
          <div class="series r-label">${G.series}</div>
          <h1 class="r-cover">${G.coverTitle}</h1>
          ${G.subtitle ? `<p class="r-body lead">${G.subtitle}</p>` : ""}
          ${G.ctaLabel ? `<a class="btn btn-light" href="${G.ctaUrl}">${G.ctaLabel}</a>` : ""}
        </div>
        ${G.coverArt4 ? `<img class="cv-art${G.coverArtEdge === "hard" ? " hard" : ""}" src="${G.coverArt4}" alt="">` : ""}` });
    },
    contents() {
      // when the copy gives each article its own one-line summary (a topic's `summary`), the contents lists the articles
      // under their chapter; otherwise each chapter with its summary (`desc`) and its page range
      const href = (pt) => `#pg-${ids[`part${pt.n}`] || pt.first() || 1}`;
      // GUIDE.contentsArticles: the copy's contents lists every article under its chapter, with or without summaries
      const byArticle = G.contentsArticles || G.sequence.some((it) => it.type === "topic" && it.summary);
      const toc = byArticle
        ? G.parts.map((pt) => `<div class="toc-p"><a class="toc-ph r-label" href="${href(pt)}">${pt.label || `Part ${pt.n}`}&ensp;/&ensp;${pt.title}</a>${
          G.sequence.filter((it) => it.type === "topic" && it.part === pt.n).map((it) => `<div class="toc-r toc-a"><div><a class="nm" href="#pg-${ids[it.id] || 1}">${it.headline}</a>${it.summary ? `<p class="r-small sm">${it.summary}</p>` : ""}</div><span class="pg">${pad(ids[it.id] || 0)}</span></div>`).join("")}</div>`).join("")
        : G.parts.map((pt) => `<div class="toc-r"><div><a class="nm" href="${href(pt)}">${pt.label ? `${pt.label}: ` : ""}${pt.title}</a>${pt.desc ? `<p class="r-body sm">${pt.desc}</p>` : ""}</div><span class="pg">${pt.pages()}</span></div>`).join("");
      shell({ id: "contents", inner: `<div class="body">
          <h2 class="r-head">${G.contentsTitle || "Contents"}</h2>
          ${G.contentsLead ? `<p class="r-body measure lead">${G.contentsLead}</p>` : ""}
          <div class="toc${G.contentsColumns === 2 ? " toc-2" : ""}">${toc}</div>
        </div>` });
    },
    opener(pt) {
      const a = pt.art4 || {};
      shell({ id: `part${pt.n}`, cls: "op4", style: a.bg ? `--opener-bg:${a.bg}` : "", folio: "top", inner: `
        ${logo()}
        <div class="tx">
          <div class="k r-label">${pt.label || `Part ${pt.n}`}</div>
          <h2 class="r-display">${pt.title}</h2>
          ${pt.lead || pt.desc ? `<p class="r-body lead">${pt.lead || pt.desc}</p>` : ""}
          <div class="ic"><div class="h r-label">In this chapter</div><div class="g">${pt.topics().map((t) => `<a href="#pg-${t.page}">${t.headline}<span>${pad(t.page)}</span></a>`).join("")}</div></div>
        </div>
        ${a.src ? `<div class="band${G.openerArtFade ? " fade" : ""}"><img src="${a.src}" alt="" ${photoAttrs(a, `Part ${pt.n}'s picture`)}></div>` : ""}
        ${a.shape ? `<div class="band shape" data-shape="opener:${a.shape}"></div>` : ""}` });
    },
    statement(p) {
      shell({ id: p.id, cls: "qp", inner: `<div class="q">${qText(p.text, !!p.by)}${p.by ? `<p class="r-body by">${p.by}</p>` : ""}</div>` });
    },
    topic(p) {
      const H = `<h2 class="r-head">${p.headline}</h2>`;
      const L = lede(p.lede), X = p.exhibit ? exhibit(p.exhibit) : "";
      const R = `${blocks(p.blocks)}${takeaway(p.takeaway)}${cta(p.cta)}${sources(p.sources)}`;
      const page = (suffix, html, cont) => {
        const id = suffix ? `${p.id}-${suffix}` : p.id;
        shell({ id, rh: chapter(p.part), inner: `<div class="body ${cont ? "cont" : ""}" data-topic="${id}">${html}</div>` });
      };
      const q = /\?\s*$/.test(p.headline);
      if (p.body) {
        let firstPara = true;
        const out = [H];
        const add = (html, bi) => out.push(html.replace(/^<(\w+)/, `<$1 data-bi="${bi}"`));
        p.body.forEach((it, bi) => {
          if (typeof it === "string") {
            // a paragraph that introduces what follows (it ends with a colon) never ends a page
            const kn = /:$/.test(it.replace(/<[^>]+>/g, "").trim()) ? " kn" : "";
            add(`<p class="r-body measure${firstPara ? " lead" : ""}${kn}">${it}</p>`, bi); firstPara = false; return;
          }
          if (it.type === "exhibit") { exhibitPieces2(it).forEach((x) => add(x, bi)); return; }
          // a note qualifies the paragraph above it: that paragraph never ends a page, so the two always share one
          if (it.type === "note" && out.length > 1) out[out.length - 1] = keepNext(out[out.length - 1]);
          // sources normally sit at the foot of the page; when another article runs on below, they stay with their own text
          if (it.type === "sources") {
            // a source note never sits alone on a page: whatever comes before it moves overleaf with it
            if (out.length > 1) out[out.length - 1] = keepNext(out[out.length - 1]);
            add(sources(it.items).replace('class="sources', `class="sources${it.inline ? " inline" : ""}`), bi); return;
          }
          // the next article, run on below the last one: its headline never ends a page and moves with its first paragraph
          if (it.type === "headline") { add(`<h2 class="r-head run-on kn" data-anchor="${it.id}">${it.text}</h2>`, bi); firstPara = true; return; }
          firstPara = false;
          // lists run on overleaf between items, never inside one; a short tick list (4 items or fewer) stays together,
          // and a longer list keeps at least two items on each side of a page break
          const n = it.items ? it.items.length : 0;
          const keep = (i) => ((it.type === "checklist" && (n <= 4 || it.page)) ? i < n - 1 : (n >= 3 && (i === 0 || i === n - 2))) ? " kn" : "";
          if (it.type === "steps") { it.items.forEach((x, i) => add(`<div class="u u-steps${i ? " u-cont" : ""}${keep(i)}"><ol class="steps"><li class="r-body"><span>${i + 1}</span><div>${x.h ? `<div class="h">${x.h}</div>` : ""}<div>${x.txt}</div></div></li></ol></div>`, bi)); return; }
          if (it.type === "list") { it.items.forEach((x, i) => add(`<div class="u u-list${i ? " u-cont" : ""}${keep(i)}"><ul class="lst"><li class="r-body"><span>–</span><span>${x}</span></li></ul></div>`, bi)); return; }
          if (it.type === "checklist") { it.items.forEach((x, i) => add(`<div class="u u-checklist${i ? " u-cont" : ""}${keep(i)}"><div class="ck${it.page ? " meeting" : ""}">${!i && it.label ? `<div class="ck-h r-label">${it.label}</div>` : ""}<ul><li class="r-body"><span class="box"></span><div>${x.h ? `<b>${x.h}</b> ` : ""}${x.txt || ""}</div></li></ul></div></div>`, bi)); return; }
          // a subhead never ends a page
          add(`<div class="u u-${it.type}${it.type === "sub" ? " kn" : ""}">${B[it.type](it)}</div>`, bi);
        });
        p.unitCount = out.length;
        const units = out.map((u, i) => u.replace(/^<(\w+)/, `<$1 data-u="${i}"`));
        // a question headline over an article too long for one page gets its own page when the answer then fits the next
        // one, which doesn't repeat it (p.split, set by build); when the answer doesn't fit either, the article flows
        if (p.split && q && !p.flow) {
          shell({ id: p.id, cls: "qp", inner: `<div class="q">${qText(p.headline)}</div>` });
          page("b", units.slice(1).join(""), true);
          return;
        }
        const cuts = [0, ...(p.flow || []), units.length];
        for (let k = 0; k + 1 < cuts.length; k += 1) page(k ? String.fromCharCode(97 + k) : "", units.slice(cuts[k], cuts[k + 1]).join(""), k > 0);
        return;
      }
      // flow: a topic still too long after the splits below runs on overleaf at a paragraph, never inside one.
      // It keeps its headline on the first page: a question page only earns its place when the answer then fits one page.
      if (p.flow) {
        const lp = !p.lede ? [] : Array.isArray(p.lede) ? p.lede : [p.lede];
        const colon = (x) => (/:$/.test(String(x).replace(/<[^>]+>/g, "").trim()) ? " kn" : "");
        const list = [H, ...lp.map((x, i) => `<p class="r-body measure ${i ? "" : "lead"}${colon(x)}">${x}</p>`), ...exhibitPieces(p),
          blocks(p.blocks), takeaway(p.takeaway), cta(p.cta)].filter((u) => u && u.trim());
        const src = sources(p.sources);
        if (src) { if (list.length > 1) list[list.length - 1] = keepNext(list[list.length - 1]); list.push(src); }
        const units = list.map((u, i) => u.replace(/^<(\w+)/, `<$1 data-u="${i}"`));
        p.unitCount = units.length;
        const cuts = [0, ...p.flow, units.length];
        for (let k = 0; k + 1 < cuts.length; k += 1) page(k ? String.fromCharCode(97 + k) : "", units.slice(cuts[k], cuts[k + 1]).join(""), k > 0);
        return;
      }
      if (!p.split) { page("", H + L + X + R); return; }
      // a headline that asks a question gets its own page, and the next page answers it without repeating it
      if (q) {
        shell({ id: p.id, cls: "qp", inner: `<div class="q">${qText(p.headline)}</div>` });
        page("b", L + X + R, true);
        return;
      }
      // any other headline: the article simply continues overleaf
      if (R.trim()) { page("", H + L + X); page("b", R, true); } else { page("", H + L); page("b", X, true); }
    },
    // the complete text; longer than a page, it runs on overleaf between paragraphs under the same heading (p.flow, set
    // by build), never inside one
    disclosures(p) {
      const head = `<h2 class="r-head">${p.title || "Disclosures"}</h2>`;
      const units = p.paras.map((x, i) => `<p data-u="${i}">${x}</p>`);
      const cuts = [0, ...(p.flow || []), units.length];
      for (let k = 0; k + 1 < cuts.length; k += 1) {
        const id = k ? `${p.id}-${String.fromCharCode(97 + k)}` : p.id;
        shell({ id, cls: "discl", inner: `<div class="body" data-topic="${id}">${head}${units.slice(cuts[k], cuts[k + 1]).join("")}</div>` });
      }
    },
    back(p) {
      // the headline follows the question-page rule: Bricolage for six words or fewer, a longer sentence in Work Sans Semibold
      const words = String(p.headline).replace(/<[^>]+>/g, " ").trim().split(/\s+/).length;
      shell({ id: p.id || "back", cls: "back", folio: "none", inner: `
        ${logo()}${p.site ? `<span class="site">${p.site}</span>` : ""}
        <div class="bk">
          <h2 class="bk-h ${words > 6 ? "r-quote" : "r-display"}">${p.headline}</h2>
          ${p.text ? `<p class="r-body text1">${p.text}</p>` : ""}
          ${p.lines ? `<div class="r-body lines">${p.lines.map((l) => `<div>${l}</div>`).join("")}</div>` : ""}
          ${p.qr ? `<div class="bk-act">${p.button ? `<a class="btn btn-light" href="${p.url || G.ctaUrl}">${p.button}</a>` : ""}<a class="bk-qr" href="${QR.url}">${qrSvg()}<span class="bk-qrcap">${p.qrCaption || QR.caption}</span></a></div>`
            : p.button ? `<a class="btn btn-light" href="${p.url || G.ctaUrl}">${p.button}</a>` : ""}
        </div>
        ${p.cols ? `<div class="bk-cols">${p.colsIntro ? `<div class="ci">${p.colsIntro}</div>` : ""}${p.cols.map((c) => `<div>${c.map((l, i) => `<div class="${i ? "" : "semi"}">${l}</div>`).join("")}</div>`).join("")}</div>` : ""}
        ${p.foot ? `<div class="bk-foot">${p.foot.map((l) => `<div>${l}</div>`).join("")}</div>` : ""}` });
    },
  };

  // an exhibit on an article's first page starts at GUIDE.exhibitTop pt from the top (default 320 pt), or 48 pt after the text
  // above it, whichever is lower on the page. 0 or false turns the hold off; an exhibit's own `hold` overrides the guide's.
  function holdExhibits() {
    const guideTop = G.exhibitTop === undefined ? 320 : (G.exhibitTop || 0);
    document.querySelectorAll(".page .body:not(.cont) .ex").forEach((ex) => {   // a continuation page has no lead to clear
      const pt = ex.dataset.hold !== undefined ? Number(ex.dataset.hold) : guideTop;
      if (!pt) return;
      const px = pt * 4 / 3;
      const page = ex.closest(".page").getBoundingClientRect().top;
      const top = ex.getBoundingClientRect().top - page;
      if (top < px) ex.style.marginTop = `${parseFloat(getComputedStyle(ex).marginTop) + (px - top)}px`;
    });
  }


  // an opener whose text runs into the art band keeps its words and gets a shorter band: the band starts 24 pt below the
  // text and the picture is cropped around its middle (brief long-chapter art with the subject in the middle third)
  // a title never breaks a hyphenated compound at its hyphen: "up-" / "and-comers" reads as two words
  function keepCompounds() {
    document.querySelectorAll(".r-cover, .r-display, .r-head, .r-quote").forEach((el) => {
      const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      const nodes = [];
      while (walk.nextNode()) if (/\w-\w/.test(walk.currentNode.nodeValue)) nodes.push(walk.currentNode);
      nodes.forEach((t) => {
        const span = document.createElement("span");
        span.innerHTML = t.nodeValue.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/[\w’']+(?:-[\w’']+)+/g, (w) => `<span class="nw">${w}</span>`);
        t.replaceWith(...span.childNodes);
      });
    });
  }
  function fitCoverArt() {
    document.querySelectorAll(".cover .cv-art.hard").forEach((img) => {
      const pg = img.closest(".page").getBoundingClientRect();
      const top = img.closest(".page").querySelector(".cv").getBoundingClientRect().bottom - pg.top + 64;
      img.style.height = `${pg.height - top}px`; img.style.objectFit = "cover";
    });
  }
  // the QR code brings no new colour (design decision, December 2026): it takes the colour of what it sits beside (the
  // button's fill, or in the corner the footer's ink) when that reaches 4.5:1 on the page, so the page stays balanced;
  // otherwise the headline's ink, which always does. 4.5:1, not WCAG's 3:1 for graphics: a camera has to read it.
  // It sits beside the button, tops level; if it would come within 24px of any text there, it moves
  // to the bottom corner, level with the footer's last line, and the footer narrows to clear it. Never closer than 24px
  // to a line of the headline or text, or to the footer or columns block.
  function fitBackQR() {
    const lum = (c) => { const v = c.map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
    const textBoxes = (pg) => {
      const out = [];
      pg.querySelectorAll(".bk .btn, .logo, .site").forEach((el) => out.push(el.getBoundingClientRect()));
      // headline and text by their lines; the columns and the footer as one block each, since the eye reads them as one
      pg.querySelectorAll(".bk .bk-h, .bk .r-body, .bk-cols, .bk-foot").forEach((el) => {
        const lines = [];
        const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        while (walk.nextNode()) { const r = document.createRange(); r.selectNodeContents(walk.currentNode); lines.push(...[...r.getClientRects()].filter((b) => b.width)); }
        if (!lines.length) return;
        if (!el.matches(".bk-cols, .bk-foot")) { out.push(...lines); return; }
        out.push({ left: Math.min(...lines.map((b) => b.left)), right: Math.max(...lines.map((b) => b.right)), top: Math.min(...lines.map((b) => b.top)), bottom: Math.max(...lines.map((b) => b.bottom)), width: 1, height: 1 });
      });
      return out.filter((b) => b.width && b.height);
    };
    document.querySelectorAll(".bk-qr").forEach((qr) => {
      const pg = qr.closest(".page");
      const clear = () => { const q = qr.getBoundingClientRect(); return textBoxes(pg).every((b) => q.left >= b.right + 24 || q.right <= b.left - 24 || q.top >= b.bottom + 24 || q.bottom <= b.top - 24); };
      let low = false;
      if (!clear()) {
        low = true;
        pg.classList.add("qr-low");
        const P = pg.getBoundingClientRect(), bk = qr.closest(".bk").getBoundingClientRect();
        Object.assign(qr.style, { position: "absolute", right: "0", top: `${P.bottom - 44 - qr.offsetHeight - bk.top}px` });
        if (!clear()) console.error("Back cover: the QR code has no place 24px clear of the text, beside the button or in the bottom corner. Tell the user, and ask whether to leave it out");
      }
      const rgbOf = (c) => { const m = String(c).match(/[\d.]+/g); return m && !(m.length > 3 && Number(m[3]) === 0) ? m.slice(0, 3).map(Number) : null; };
      const bg = lum(rgbOf(getComputedStyle(pg).backgroundColor) || [255, 255, 255]);
      const ratio = (c) => { const l = lum(c); return (Math.max(l, bg) + 0.05) / (Math.min(l, bg) + 0.05); };
      const btn = pg.querySelector(".bk .btn"), foot = pg.querySelector(".bk-foot"), head = pg.querySelector(".bk .bk-h");
      const options = [
        low ? foot && rgbOf(getComputedStyle(foot).color) : btn && rgbOf(getComputedStyle(btn).backgroundColor),
        head && rgbOf(getComputedStyle(head).color),
        [255, 255, 255], [0, 0, 0],
      ].filter(Boolean);
      const pick = options.find((c) => ratio(c) >= 4.5) || options.sort((a, b) => ratio(b) - ratio(a))[0];
      qr.style.color = `rgb(${pick.join(",")})`;
      qr.dataset.contrast = ratio(pick).toFixed(2);
    });
  }
  // charts: the bars start 24 pt past the longest label, never before the 132 pt line and never past 316 pt (a longer
  // label wraps there); every bar in a chart shares one scale from zero, the longest ending where its value still fits
  // inside the right rail
  function fitCharts() {
    const MIN = 106.667, MAX = 352, GAP = 32;
    const textW = (el) => { if (!el || !el.textContent.trim()) return 0; const r = document.createRange(); r.selectNodeContents(el); return r.getBoundingClientRect().width; };
    const start = (els) => { const w = Math.max(0, ...els.map(textW)); return w ? Math.max(MIN, w + GAP) : 0; };
    document.querySelectorAll(".bars, .stack, .gbars").forEach((c) => {
      const isBars = c.matches(".bars"), isGroups = c.matches(".gbars");
      let x0 = start([...c.querySelectorAll(isBars ? ".br-l" : isGroups ? ".gb-l" : ".st-l")]);
      if (x0 > MAX) { c.classList.add("wrap"); x0 = MAX; }
      c.style.setProperty("--x0", `${x0}px`);
      if (isBars) {
        const rows = [...c.querySelectorAll(".br-row")];
        const tail = Math.max(...rows.map((r) => [...r.querySelector(".br-plot").children].filter((k) => !k.matches(".br-bar, .br-track")).reduce((s, k) => s + textW(k) + 16, 0)));
        const L = rows[0].querySelector(".br-plot").getBoundingClientRect().width - tail;
        const ns = rows.map((r) => Number(r.querySelector(".br-bar").dataset.n));
        const max = Number(c.dataset.max) || Math.max(...ns);
        rows.forEach((r, i) => {
          r.querySelector(".br-bar").style.width = `${Math.max(0, (ns[i] / max) * L)}px`;
          const t = r.querySelector(".br-track");
          if (t) t.style.width = `${L}px`;
        });
        return;
      }
      if (isGroups) {
        const sw = Math.max(0, ...[...c.querySelectorAll(".gb-s")].map(textW));
        c.style.setProperty("--sw", sw ? `${sw + 10.667}px` : "0px");   // the series' names in one column, 8 pt before the bars
        const vw = Math.max(...[...c.querySelectorAll(".gb-v")].map(textW));
        const L = c.querySelector(".gb-bars").getBoundingClientRect().width - (sw ? sw + 10.667 : 0) - 16 - vw;
        const bars = [...c.querySelectorAll(".gb-bar")];
        const max = Math.max(...bars.map((x) => Number(x.dataset.n)));
        bars.forEach((x) => { x.style.width = `${Math.max(0, (Number(x.dataset.n) / max) * L)}px`; });
        return;
      }
      const rows = [...c.querySelectorAll(".st-row")];
      const tw = Math.max(0, ...rows.map((r) => textW(r.querySelector(".st-total"))));
      c.style.setProperty("--tw", tw ? `${tw + 24}px` : "0px");
      const L = rows[0].querySelector(".st-plot").getBoundingClientRect().width;
      const max = Math.max(...rows.map((r) => [...r.querySelectorAll(".st-part")].reduce((s, el) => s + Number(el.dataset.n), 0)));
      rows.forEach((r) => {
        let out = false;
        r.querySelectorAll(".st-part").forEach((el) => {
          const w = (Number(el.dataset.n) / max) * L;
          el.style.width = `${w}px`;
          const t = el.querySelector(".st-t");
          t.classList.remove("out", "end");
          if (textW(t) + 24 > w) {   // a name wider than its part sits just above it, flush with the part's nearer end
            t.classList.add("out"); out = true;
            if (el.offsetLeft + w / 2 > L / 2) t.classList.add("end");
          }
        });
        r.classList.toggle("has-out", out);
      });
    });
    checkCharts();
  }
  // a printed value and the number it is drawn from must agree, and a stacked row's parts must add up to its printed
  // total: otherwise the render stops (the copy and the chart would say different things)
  function checkCharts() {
    document.querySelectorAll(".bars [data-n], .stack [data-n], .gbars [data-n]").forEach((el) => {
      const n = Number(el.dataset.n), p = parseV(el.dataset.v), name = el.dataset.label;
      if (!Number.isFinite(n)) { say(`Chart "${name}": no number (n) is given for ${el.dataset.v}`); return; }
      if (!p) { say(`Chart "${name}": the printed value "${el.dataset.v}" has no number in it`); return; }
      const val = el.dataset.gone ? Math.abs(p.val) : p.val;
      if (Math.abs(val - n) > p.tol + 1e-9) say(`Chart "${name}": prints ${el.dataset.v} but is drawn from ${n}. Check both against the copy; never change the copy's figure to match`);
    });
    document.querySelectorAll(".st-row").forEach((row) => {
      const t = row.querySelector(".st-total");
      if (!t || !t.dataset.v) return;
      const p = parseV(t.dataset.v);
      const sum = [...row.querySelectorAll(".st-part:not(.gone)")].reduce((s, el) => s + Number(el.dataset.n), 0);
      if (!p || Math.abs(p.val - sum) > p.tol + 1e-9) say(`Chart "${row.querySelector(".st-l").textContent}": the parts add up to ${sum}, but the total prints ${t.dataset.v}`);
    });
  }
  // company-guide shapes (kit/shapes.js), drawn from the theme's stops (theme.css: --s0 … --s4, --shape-hues) at the
  // height the page leaves them: on the cover, from 36 px under the words to 32 px above the awards (44 px above the foot
  // without awards); on an opener, the band
  function drawShapes() {
    const els = [...document.querySelectorAll("[data-shape]")];
    if (!els.length) return;
    if (!window.SHAPES) { say("This guide asks for shapes but doesn't load _kit/shapes.js: add <script src=\"_kit/shapes.js\"></script> after logo.js in guide.html, and copy shapes.js from ~/.datalign-guide into _kit"); return; }
    const css = getComputedStyle(document.documentElement), P = [0, 1, 2, 3, 4].map((i) => css.getPropertyValue(`--s${i}`).trim());
    if (P.some((c) => !/^#[0-9a-fA-F]{6}$/.test(c))) { say("theme.css has no theme stops (--s0 … --s4) for the shapes: write it again with tools/palette.mjs <theme> <5 stops> --out theme.css"); return; }
    const multi = css.getPropertyValue("--shape-hues").trim() === "multi";
    els.forEach((el, n) => {
      const [kind, type] = el.dataset.shape.split(":"), set = window.SHAPES[kind];
      const draw = set && set[type] && (kind === "cover" ? set[type].draw : set[type]);
      if (!draw) { say(`No ${kind} shape called "${type}": choose one of ${Object.keys(set || {}).join(", ")} (skill, Images: "Shapes (company guides)")`); return; }
      const pg = el.closest(".page").getBoundingClientRect();
      let H = el.getBoundingClientRect().height;
      if (kind === "cover") {
        const top = el.closest(".page").querySelector(".cv").getBoundingClientRect().bottom - pg.top + 36;
        const aw = el.closest(".page").querySelector(".awards");
        const bottom = aw ? aw.getBoundingClientRect().top - pg.top - 32 : pg.height - 44;
        el.style.top = `${top}px`; H = bottom - top;
      }
      el.innerHTML = draw(P, Math.round(H), { id: `sh${n}`, multi });
    });
  }
  function fitOpenerArt() {
    document.querySelectorAll(".op4 .band").forEach((band) => {
      const pg = band.closest(".page").getBoundingClientRect();
      const tx = band.closest(".page").querySelector(".tx").getBoundingClientRect();
      const top = tx.bottom - pg.top + 32;
      if (top > band.getBoundingClientRect().top - pg.top) band.style.height = `${pg.height - top}px`;
    });
  }

  function build(guide) {
    G = guide;
    // the disclosures' pages are found by id like an article's: the first is "disclosures", any other "disclosures-<n>"
    G.sequence.filter((it) => it.type === "disclosures").forEach((it, i) => { if (!it.id) it.id = i ? `disclosures-${i + 1}` : "disclosures"; });
    G.parts.forEach((pt) => {
      const items = () => G.sequence.filter((it) => it.part === pt.n && it.type === "topic");
      pt.topics = () => items().flatMap((it) => [{ page: ids[it.id] || 0, headline: it.headline },
        ...(it.body || []).filter((x) => x && x.type === "headline").map((x) => ({ page: ids[x.id] || 0, headline: x.text }))]);
      pt.first = () => Math.min(...items().map((it) => ids[it.id] || Infinity));
      pt.pages = () => {
        const mine = (it) => Object.keys(ids).filter((k) => k === it.id || /^-[b-z]$/.test(k.slice(it.id.length)) && k.startsWith(it.id)).map((k) => ids[k]);
        const nums = [ids[`part${pt.n}`], ...items().flatMap(mine)].filter(Boolean);
        if (!nums.length) return "";
        const a = Math.min(...nums), b = Math.max(...nums);
        return a === b ? `Page ${pad(a)}` : `Pages ${pad(a)}–${pad(b)}`;
      };
    });
    const render = () => {
      // page ids from an earlier layout go first: a page that no longer exists must not stretch a page range
      pageIds.forEach((k) => delete ids[k]);
      pageIds.clear();
      for (let pass = 0; pass < 2; pass += 1) {
        pageNo = 0; pages.length = 0; G.ids = ids;
        G.sequence.forEach((item) => (item.type === "opener" ? P.opener(G.parts.find((x) => x.n === item.part)) : P[item.type](item)));
      }
      document.getElementById("doc").innerHTML = pages.join("");
      resolveRefs(document.getElementById("doc"));
      keepCompounds();
      fitCharts();
      holdExhibits();
      fitOpenerArt();
      drawShapes();
      fitCoverArt();
      fitBackQR();
      document.querySelectorAll("[data-anchor]").forEach((el) => { ids[el.dataset.anchor] = Number(el.closest(".page").dataset.page); });
    };
    render();
    // a topic whose page overflows (skill, Process step 8): a question headline gets its own page and the next page
    // answers it; any other article continues overleaf after its exhibit. An answer or second page that still overflows
    // is left to the flow below, which keeps the headline on the first page: a question page only earns its place when
    // the answer then fits one page. Type and spacing never change to fit.
    for (let round = 0; round < 2; round += 1) {
      let changed = false;
      document.querySelectorAll("[data-topic]").forEach((body) => {
        const lowest = Math.max(...[...body.children].map((c) => c.getBoundingClientRect().bottom));
        if (lowest <= body.getBoundingClientRect().bottom + 0.5) return;
        if (/-[b-z]$/.test(body.dataset.topic)) return;
        const item = G.sequence.find((x) => x.id === body.dataset.topic);
        if (!item || item.type !== "topic" || item.split || item.flow) return;
        // an article in the content's own order splits only at its question; run-on articles never do
        if (item.body && (!/\?\s*$/.test(item.headline) || item.body.some((x) => x && x.type === "headline"))) return;
        item.split = 1; changed = true;
      });
      if (!changed) break;
      render();
    }
    // still too long: the topic flows. Each round moves the first paragraph or exhibit that crosses the
    // bottom of a page to the next page. A single unit taller than a page is left and reported by the render.
    for (let round = 0; round < 24; round += 1) {
      let changed = false;
      document.querySelectorAll("[data-topic]").forEach((body) => {
        const bottom = body.getBoundingClientRect().bottom + 0.5;
        const item = G.sequence.find((x) => x.id === body.dataset.topic.replace(/-[b-z]$/, ""));
        if (Math.max(...[...body.children].map((c) => c.getBoundingClientRect().bottom)) <= bottom) {
          // fits: but a subhead, an introducing paragraph or the text before a source note may not be the last thing on a
          // page the article runs on from
          if (!item || item.type !== "topic" || !item.flow) return;
          const ks = [...body.children].filter((c) => c.dataset.u);
          const end = ks[ks.length - 1];
          const u = end ? Number(end.dataset.u) : -1;
          if (ks.length > 1 && end.classList.contains("kn") && u < item.unitCount - 1 && !item.flow.includes(u)) {
            item.flow = [...item.flow.filter((x) => x !== u + 1), u].sort((a, b) => a - b); changed = true;
          }
          return;
        }
        if (!item) return;
        if (!item.flow) {
          // an article that split (at its question, or after its exhibit) and still overflows starts again from its
          // headline: lay it out whole once before finding where it runs on
          const was = item.split;
          item.flow = []; item.split = 0; changed = true;
          if (!item.body || was) return;
        }
        const kids = [...body.children].filter((c) => c.dataset.u);
        const over = kids.find((c) => c.getBoundingClientRect().bottom > bottom);
        if (!over) return;
        // a body exhibit taller than a page: cut it at the first row or item that crosses the bottom
        if (item.body && over.matches(".ex") && over.getBoundingClientRect().height > body.getBoundingClientRect().height) {
          const ex = item.body[Number(over.dataset.bi)];
          let r = -1;
          const tb = over.querySelector("table.tb");
          if (tb) r = [...tb.tBodies[0].rows].findIndex((tr) => tr.getBoundingClientRect().bottom > bottom);
          const cols = [...over.querySelectorAll(".cols3 .col")];
          if (cols.length) r = Math.min(...cols.map((col) => { const i = [...col.querySelectorAll(".ci")].findIndex((ci) => ci.getBoundingClientRect().bottom > bottom); return i < 0 ? Infinity : i; }));
          if (r > 0 && r !== Infinity) {
            const u = Number(over.dataset.u);
            ex.cut = [...(ex.cut || []), Number(over.dataset.from || 0) + r].sort((a, b) => a - b);
            item.flow = [...item.flow.map((x) => (x > u ? x + 1 : x)), u + 1].sort((a, b) => a - b);
            changed = true;
            return;
          }
        }
        // a table taller than a whole page cannot move whole: cut it before the first row that crosses the bottom
        const tb = over.matches(".ex") && item.exhibit && item.exhibit.blocks.length === 1 && over.querySelector("table.tb");
        if (tb && over.getBoundingClientRect().height > body.getBoundingClientRect().height) {
          const r = [...tb.tBodies[0].rows].findIndex((tr) => tr.getBoundingClientRect().bottom > bottom);
          if (r > 0) {
            const u = Number(over.dataset.u);
            item.tcut = [...(item.tcut || []), Number(over.dataset.from || 0) + r].sort((a, b) => a - b);
            item.flow = [...item.flow.map((x) => (x > u ? x + 1 : x)), u + 1].sort((a, b) => a - b);
            changed = true;
            return;
          }
        }
        if (over === kids[0]) return;
        const prev = kids[kids.indexOf(over) - 1];
        if (prev && prev !== kids[0] && prev.classList.contains("kn")) {
          const pu = Number(prev.dataset.u);
          if (!item.flow.includes(pu)) { item.flow = [...item.flow, pu].sort((a, b) => a - b); changed = true; }
          return;
        }
        const u = Number(over.dataset.u);
        if (!item.flow.includes(u)) { item.flow = [...item.flow, u].sort((a, b) => a - b); changed = true; }
      });
      if (!changed) break;
      render();
    }
    // a run-on article's page number is known only after the last layout: build once more so lists and contents show it
    if (document.querySelector("[data-anchor]")) render();
    finalChecks();
    framePhotos();
  }
  // the kind of guide decides where its pictures come from (skill, Process step 3): a city or company guide shows the
  // user's photographs, each with its source (credit), or generated illustrations only after the user said yes to them
  // (generatedOK: their words and the date)
  function checkPictures() {
    const kind = G.kind;
    if (!["topic", "city", "company"].includes(kind)) {
      say(`GUIDE.kind is ${kind ? `"${kind}"` : "missing"}: write "topic", "city" or "company", the kind of guide you judged (skill, Process step 3)`);
      return;
    }
    if (kind === "topic") return;
    // a company guide's pictures are shapes (design decision, December 2026): no photographs, no generated illustrations
    if (kind === "company") {
      if (G.coverPhoto || G.coverArt4 || G.parts.some((pt) => pt.art4 && pt.art4.src)) say("A company guide's pictures are shapes the kit draws from the theme, never photographs or generated illustrations: use coverShapes and each part's art4: { shape } (skill, Images: \"Shapes (company guides)\")");
      if (!G.coverShapes) say(`A company guide's cover takes shapes: set GUIDE.coverShapes to one of ${Object.keys((window.SHAPES || { cover: {} }).cover).join(", ") || "the cover shapes in kit/shapes.js"}`);
      G.sequence.filter((it) => it.type === "opener").forEach((it) => { const pt = G.parts.find((x) => x.n === it.part); if (!pt || !pt.art4 || !pt.art4.shape) say(`Part ${it.part}'s opener takes a shape: set its art4: { shape } (skill, Images: "Shapes (company guides)")`); });
      // one family for the whole guide: never three-dimensional with flat shapes, and flat ones in one style
      const S = window.SHAPES;
      if (S) {
        const used = [];
        if (G.coverShapes && S.cover[G.coverShapes]) used.push([`the cover's ${G.coverShapes}`, S.cover[G.coverShapes].family]);
        G.parts.forEach((pt) => { if (pt.art4 && pt.art4.shape && S.family[pt.art4.shape]) used.push([`Part ${pt.n}'s ${pt.art4.shape}`, S.family[pt.art4.shape]]); });
        const fams = [...new Set(used.map(([, fm]) => fm))];
        if (fams.length > 1) say(`A company guide's shapes come from one family, so the cover and every opener look like one set: ${used.map(([w, fm]) => `${w} is ${fm}`).join(", ")} (skill, Images: "Shapes (company guides)")`);
      }
      return;
    }
    const ok = String(G.generatedOK || "").trim() !== "";
    if (G.coverArt4 && !ok) say(`A ${kind} guide's cover is the user's photograph (coverPhoto), not a generated illustration (coverArt4). Generated illustrations only after the user said yes to them: their words and the date go in GUIDE.generatedOK`);
    if (ok) return;
    const pics = [...(G.coverPhoto ? [["The cover photograph", G.coverPhoto]] : []), ...G.parts.filter((pt) => pt.art4 && pt.art4.src).map((pt) => [`Part ${pt.n}'s picture`, pt.art4])];
    pics.filter(([, p]) => !String(p.credit || "").trim()).forEach(([what]) => say(`${what} has no source: in a ${kind} guide every picture is the user's photograph, with credit ("<photographer> / <library>", from what the user told you; skill, Images)`));
    pics.filter(([, p]) => !isBox(p.subject)).forEach(([what, p]) => say(`${what} ${p.subject ? "has a subject that isn't a box" : "has no subject"}: mark its main subject as subject: [left, top, right, bottom], fractions of the photo's width and height, and the kit frames the photo around it (skill, Images: "Frame each photo around its main subject")`));
  }
  // a photograph is framed around its main subject (design decision, December 2026). The photo fills its frame
  // (object-fit: cover) and moves so its subject's centre sits at the centre of the part of the frame the reader sees: an
  // opener's band, or on the cover the photo below the cover's words (from 32px under them). A frame that cuts the subject,
  // or a cover subject that reaches up behind the words, stops the render: the photo can't hold that frame.
  function framePhoto(img) {
    const nw = img.naturalWidth, nh = img.naturalHeight, fw = img.clientWidth, fh = img.clientHeight;
    if (!nw || !nh || !fw || !fh) return;   // a missing file: the render names it
    const [x0, y0, x1, y1] = img.dataset.subject.split(",").map(Number), what = img.dataset.what;
    const k = Math.max(fw / nw, fh / nh), sw = nw * k, sh = nh * k;
    const words = img.closest(".cover") && img.closest(".page").querySelector(".cv");
    const top = words ? words.getBoundingClientRect().bottom - img.getBoundingClientRect().top + 32 : 0;
    const clamp = (v, lo) => Math.min(0, Math.max(lo, v));
    const ox = clamp((fw / 2) - ((x0 + x1) / 2) * sw, fw - sw), oy = clamp((top + fh) / 2 - ((y0 + y1) / 2) * sh, fh - sh);
    img.style.objectPosition = `${ox.toFixed(2)}px ${oy.toFixed(2)}px`;
    const cut = [];
    if (x0 * sw + ox < -1) cut.push("left");
    if (x1 * sw + ox > fw + 1) cut.push("right");
    if (y0 * sh + oy < top - 1) cut.push(words ? "top, behind the cover's words" : "top");
    if (y1 * sh + oy > fh + 1) cut.push("bottom");
    if (!cut.length) return;
    const size = `the subject is ${Math.round((x1 - x0) * sw)} × ${Math.round((y1 - y0) * sh)} px at this size and the frame shows ${Math.round(fw)} × ${Math.round(fh - top)} px${words ? " below the cover's words" : ""}`;
    say(`${what}: the frame cuts its main subject at the ${cut.join(" and ")} (${size}). Choose a tighter subject only if it still says the chapter; otherwise ask for another photo${words ? " with clean sky above its subject" : ""} (skill, Images: "Frame each photo around its main subject")`);
  }
  let framed = Promise.resolve();
  function framePhotos() {
    framed = Promise.all([...document.querySelectorAll("img[data-subject]")].map((img) => img.decode().catch(() => {}).then(() => framePhoto(img))));
  }
  // after the last layout: the pictures' source, every page reference placed, and one filled button per page
  function finalChecks() {
    checkPictures();
    const doc = document.getElementById("doc");
    new Set(doc.innerHTML.match(/\[\[[^\]]*\]\]/g) || []).forEach((m) => say(`Page reference ${m} can't be placed: write [[page:<id>]] or [[last:<id>]] with the id of an article, a statement page, "contents", "disclosures" or "back", or "part<n>" for a chapter opener`));
    doc.querySelectorAll(".page").forEach((pg) => {
      const n = pg.querySelectorAll(".btn").length;
      if (n > 1) say(`Page ${pg.dataset.page} has ${n} filled buttons: one per page, where the reader is ready to act (skill, Pages: "Primary action")`);
    });
  }
  // framed: resolves once every photograph is framed around its subject (the page waits for it before it is ready)
  return { build, get framed() { return framed; } };
})();
