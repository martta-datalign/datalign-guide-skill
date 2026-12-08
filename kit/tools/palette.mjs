// Turn one Figma palette (5 stops) into the kit's colour roles, with a contrast report.
// usage: node tools/palette.mjs <name> <stop0> <stop25> <stop50> <stop75> <stop100> [--cover <hex>] [--out kit/palettes/<name>.css]
// Every role comes from the palette's own gradient, so a guide never shows a colour the palette doesn't contain.
import fs from "node:fs";

const args = process.argv.slice(2);
const name = args[0];
const stops = args.slice(1, 6).map((h) => h.toUpperCase());
const opt = (k) => { const i = args.indexOf(k); return i > -1 ? args[i + 1] : null; };
if (stops.length !== 5 || stops.some((s) => !/^#[0-9A-F]{6}$/.test(s))) {
  console.error("Give a name and five #RRGGBB stops in Figma order (0%, 25%, 50%, 75%, 100%).");
  process.exit(1);
}

const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const hex = (c) => "#" + c.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("").toUpperCase();
const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
const lum = (h) => { const [r, g, b] = rgb(h).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const mix = (a, b, t) => hex(rgb(a).map((v, i) => v + (rgb(b)[i] - v) * t)); // t = share of b; Figma gradients interpolate in sRGB

// OKLCH, for the paper tint
const toOklab = (h) => {
  const [r, g, b] = rgb(h).map(lin);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
};
const fromOklab = ([L, a, b]) => {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const enc = (v) => 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
  return hex([4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s].map(enc));
};
const hue = (h) => { const [, a, b] = toOklab(h); return Math.atan2(b, a); };

// 1. order the stops dark → light (palettes run either way)
const byL = [...stops].sort((a, b) => lum(a) - lum(b));
const darkest = byL[0], lightest = byL[4];
const darkEnd = stops.indexOf(darkest) === 0 ? 0 : 4;
const mid = stops[2];

// 2. paper: always white. A tinted page reads as a coloured page and makes the palette look heavier than it is.
const page = "#FFFFFF";

// 3. ink: always the series black, never a palette colour. Text in a palette colour tints every page
//    (green body text in Matcha Latte read as "too green"); the palette belongs to the accent and the colour pages.
const ink = "#0A0A1F";

// 4. accent: walk the palette's own gradient from the 50% stop toward the dark end; take the first point at 4.8:1 on the paper
//    (4.5:1 is the WCAG AA floor for 16px labels and links; 0.3 of margin survives JPEG and print)
const towardDark = darkEnd === 0 ? [stops[2], stops[1], stops[0]] : [stops[2], stops[3], stops[4]];
let accent = null, accentAt = null;
for (let seg = 0; seg < 2 && !accent; seg++) {
  for (let t = 0; t <= 1.0001; t += 0.01) {
    const c = mix(towardDark[seg], towardDark[seg + 1], t);
    if (contrast(c, page) >= 4.8) { accent = c; accentAt = 50 + (darkEnd === 4 ? 1 : -1) * 25 * (seg + t); break; }
  }
}

// 5. neutrals: the ink thinned toward the paper until a target contrast (not a fixed share, so a palette
//    whose darkest stop is lighter than Night still gets readable greys)
const thinTo = (target) => { let best = ink; for (let t = 0; t <= 1.0001; t += 0.005) { const c = mix(ink, page, t); if (contrast(c, page) >= target) best = c; else break; } return best; };
const ink2 = thinTo(8);     // body grey: lede, secondary text
const ink3 = thinTo(4.8);   // caption grey: notes, sources, running head
const rule = mix(ink, page, 0.86);  // hairlines

// 5b. chapter opener field: the lightest stop if it is already pale (OKLab L 0.93 or more); otherwise that stop thinned
//     toward white until it is, so an opener is always a light page even in a palette with no light stop (Peacock)
const Lof = (h) => toOklab(h)[0];
let pale = lightest;
for (let t = 0; t <= 1.0001 && Lof(pale) < 0.93; t += 0.01) pale = mix(lightest, "#FFFFFF", t);

// 5c. opener labels ("Part 2", "In this chapter"): the theme colour, as on GPT's openers, but walked further along the
//     same gradient until it reads at 4.8:1 on the opener field. The paper accent is too light on a pale tint (3.9:1 in Peacock)
let openerLabel = null;
for (let seg = 0; seg < 2 && !openerLabel; seg++) {
  for (let t = 0; t <= 1.0001; t += 0.01) {
    const c = mix(towardDark[seg], towardDark[seg + 1], t);
    if (contrast(c, pale) >= 4.8) { openerLabel = c; break; }
  }
}

// 6. colour pages (cover, disclosures, back cover) carry the palette: the darkest stop, or the cover art's sky
const dark = darkest;
const cover = opt("--cover") ? opt("--cover").toUpperCase() : dark;

const report = [
  ["page", page, "paper"],
  ["ink", ink, `text · ${contrast(ink, page).toFixed(1)}:1 on paper (needs 7)`],
  ["ink-2", ink2, `body grey · ${contrast(ink2, page).toFixed(1)}:1 (needs 8)`],
  ["ink-3", ink3, `caption grey · ${contrast(ink3, page).toFixed(1)}:1 (needs 4.5)`],
  ["rule", rule, "hairlines"],
  ["accent", accent, accent ? `links, labels, answers · ${contrast(accent, page).toFixed(1)}:1 on paper, white on it ${contrast(accent, "#FFFFFF").toFixed(1)}:1 · at ${Math.round(accentAt)}% of the gradient` : "NONE reaches 4.5:1"],
  ["dark", dark, `disclosures page · white on it ${contrast(dark, "#FFFFFF").toFixed(1)}:1`],
  ["opener", pale, `chapter opener field · black on it ${contrast("#000000", pale).toFixed(1)}:1`],
  ["op-label", openerLabel, openerLabel ? `Part label and "In this chapter" on the opener · ${contrast(openerLabel, pale).toFixed(1)}:1 on the field` : "NONE reaches 4.8:1 on the field"],
  ["light", lightest, `button on dark pages · ink on it ${contrast(ink, lightest).toFixed(1)}:1`],
  ["cover-bg", cover, `cover · white on it ${contrast(cover, "#FFFFFF").toFixed(1)}:1`],
];
const fails = [];
if (contrast(ink, page) < 7) fails.push("ink below 7:1");
if (contrast(ink2, page) < 4.5) fails.push("ink-2 below 4.5:1");
if (contrast(ink3, page) < 4.5) fails.push("ink-3 below 4.5:1");
if (!accent) fails.push("no accent reaches 4.5:1");
if (!openerLabel) fails.push("no opener label reaches 4.8:1 on the opener field");
if (contrast(ink, lightest) < 4.5) fails.push("ink on light below 4.5:1");
if (contrast(dark, "#FFFFFF") < 4.5) fails.push("white on dark below 4.5:1");
if (contrast(cover, "#FFFFFF") < 4.5) fails.push("white on cover below 4.5:1");

console.log(`${name}: ${stops.join(" → ")}`);
report.forEach(([k, v, n]) => console.log(`  ${k.padEnd(9)} ${v || "—"}  ${n}`));
console.log(fails.length ? `FAIL: ${fails.join("; ")}` : "PASS");

// the stops light → dark, for the shapes of company guides (kit/shapes.js); "multi" when they change hue (more than
// 40 degrees between the middle three), so the shapes' colour ramps walk through the middle stop instead of greying
const hueOf = (h) => { const [r, g, b] = rgb(h).map((v) => v / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  if (!d) return 0; const x = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return (x * 60 + 360) % 360; };
const byLight = [...stops].sort((a, b) => lum(b) - lum(a));
const hues = byLight.slice(1, 4).map(hueOf), spread = Math.max(...hues.flatMap((a) => hues.map((b) => Math.min(Math.abs(a - b), 360 - Math.abs(a - b)))));
const shapeHues = spread > 40 ? "multi" : "one";

const out = opt("--out");
if (out && !fails.length) {
  fs.writeFileSync(out, `/* ${name} (Figma: Design System – Datalign Publications). Stops ${stops.join(" ")}.
   Generated by tools/palette.mjs; do not edit by hand. */
:root {
  --page: ${page}; --ink: ${ink}; --ink-2: ${ink2}; --ink-3: ${ink3}; --rule: ${rule};
  --accent: ${accent}; --light: ${lightest}; --dark: ${dark}; --cover-bg: ${cover}; --opener-bg: ${pale}; --opener-label: ${openerLabel};
  --s0: ${byLight[0]}; --s1: ${byLight[1]}; --s2: ${byLight[2]}; --s3: ${byLight[3]}; --s4: ${byLight[4]}; --shape-hues: ${shapeHues};
}
`);
  console.log("wrote", out);
}
