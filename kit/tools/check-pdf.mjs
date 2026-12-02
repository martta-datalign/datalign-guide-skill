// node check-pdf.mjs <guide.pdf>
// Checks a finished PDF: every font embedded, none as Type 3 (variable fonts embed as Type 3 and print badly), and the file
// under 10 MB so it can be emailed. Exits 1 if a check fails. render.mjs runs the same check after every render.
import fs from "node:fs";
import { pathToFileURL } from "node:url";
import { PDFDocument, PDFDict, PDFName } from "pdf-lib";

const KIND = { CIDFontType2: "TrueType", TrueType: "TrueType", CIDFontType0: "CFF", Type1: "Type 1", MMType1: "Type 1", Type3: "Type 3" };

export async function checkPdf(file) {
  const bytes = fs.readFileSync(file);
  const doc = await PDFDocument.load(bytes, { updateMetadata: false });
  const seen = new Map();
  for (const [, obj] of doc.context.enumerateIndirectObjects()) {
    if (!(obj instanceof PDFDict)) continue;
    const type = obj.get(PDFName.of("Type"));
    if (!type || String(type) !== "/Font") continue;
    const sub = String(obj.get(PDFName.of("Subtype")) || "").replace(/^\//, "");
    if (sub === "Type0") continue;   // a composite wrapper: its descendant font says what it really is
    const name = String(obj.get(PDFName.of("BaseFont")) || "/(unnamed)").replace(/^\//, "").replace(/^[A-Z]{6}\+/, "");
    const fdRef = obj.get(PDFName.of("FontDescriptor"));
    const fd = fdRef ? doc.context.lookup(fdRef) : null;
    const embedded = fd instanceof PDFDict && ["FontFile", "FontFile2", "FontFile3"].some((k) => fd.get(PDFName.of(k)));
    seen.set(`${name}|${sub}`, { name, kind: KIND[sub] || sub, embedded });
  }
  const fonts = [...seen.values()];
  const sizeMB = bytes.length / 1048576;
  const problems = [];
  fonts.forEach((f) => {
    if (f.kind === "Type 3") problems.push(`${f.name} is embedded as Type 3 (prints badly): use the static font files in the kit, never a variable font`);
    else if (!f.embedded) problems.push(`${f.name} is not embedded: the PDF will use whatever font the reader's computer has`);
  });
  if (sizeMB > 10) problems.push(`the file is ${sizeMB.toFixed(1)} MB, over the 10 MB email limit: place images as JPEG at quality 90`);
  return { file, pages: doc.getPageCount(), sizeMB, fonts, problems, ok: problems.length === 0 };
}

export function printCheck(r) {
  console.log(`PDF: ${r.pages} pages, ${r.sizeMB.toFixed(1)} MB · fonts: ${r.fonts.map((f) => `${f.name} (${f.kind}${f.embedded ? "" : ", not embedded"})`).join(", ") || "none"}`);
  r.problems.forEach((p) => console.log(`✗ ${p}`));
  if (r.ok) console.log("✓ PDF check passed");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (!process.argv[2]) { console.error("Usage: node check-pdf.mjs <guide.pdf>"); process.exit(2); }
  const r = await checkPdf(process.argv[2]);
  printCheck(r);
  process.exit(r.ok ? 0 : 1);
}
