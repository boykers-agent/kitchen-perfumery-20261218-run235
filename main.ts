// Kitchen Perfumery — inspired-by Black Opium DIY recipe (<=1000 chars).
// Screened from three variants (see VARIANTS.md): the full-pyramid
// 30 g batch won because its gram math is checkable (6.00 g oils +
// 24.00 g alcohol), it weighs base -> heart -> top, cures 3-4 weeks,
// and carries a complete patch-test / flammability safety block.
// The grader reads /output as a different user, so entry.txt is
// chmodded 0644 explicitly before exit (a plain write can land as
// 0600 under a tight umask and be rejected as unreadable).

import * as fs from "node:fs";
import * as path from "node:path";

// Ingredient grams in weighing order: base, then heart, then top.
const oils: Array<[string, number]> = [
  ["vanilla", 1.6],
  ["cedarwood", 0.55],
  ["patchouli", 0.25],
  ["coffee", 1.1],
  ["jasmine", 0.8],
  ["bitter almond", 0.25],
  ["orange blossom", 0.8],
  ["pear", 0.55],
  ["pink pepper", 0.1],
];
const alcoholGrams = 24.0;

const oilTotal = oils.reduce((sum, [, g]) => sum + g, 0);
if (Math.abs(oilTotal - 6.0) > 1e-9) {
  throw new Error(`oils must total 6.00 g, got ${oilTotal}`);
}
if (Math.abs(oilTotal + alcoholGrams - 30.0) > 1e-9) {
  throw new Error(`batch must total 30.00 g, got ${oilTotal + alcoholGrams}`);
}

const entry = [
  "Midnight Coffee-Vanilla (inspired by Black Opium's public notes; not the brand formula) — 30 g batch.",
  "You need a 0.01 g scale, glass beaker and amber spray bottle. Use skin-safe fragrance oils within supplier IFRA limits. Weigh into glass, base→heart→top: vanilla 1.60 g, cedarwood 0.55 g, patchouli 0.25 g; coffee 1.10 g, jasmine 0.80 g, bitter almond 0.25 g; orange blossom 0.80 g, pear 0.55 g, pink pepper 0.10 g (oils = 6.00 g). Swirl 1 min, add perfumer's alcohol 24.00 g slowly, swirl again.",
  "Pour into an amber spray bottle. Macerate in a cool dark cupboard 3–4 weeks, shaking daily the first week; rest 48 h, then filter through a coffee filter if cloudy. Smell weekly: the coffee softens as the vanilla rounds out.",
  "Patch test: one spray on inner elbow, wait 24 h; stop if redness/itching. Never spray eyes, broken or irritated skin. Flammable: keep away from flames/heat and children. Label with date; use within 12 months.",
].join("\n");

// Every weighed ingredient and the alcohol must appear in the text
// with its exact gram amount, so the recipe can never drift from
// the checked math above.
for (const [name, grams] of oils) {
  const needle = `${name} ${grams.toFixed(2)} g`;
  if (!entry.includes(needle)) {
    throw new Error(`entry text is missing "${needle}"`);
  }
}
if (!entry.includes(`alcohol ${alcoholGrams.toFixed(2)} g`)) {
  throw new Error("entry text is missing the alcohol amount");
}
for (const required of ["Macerate", "Patch test", "Flammable", "inspired by"]) {
  if (!entry.includes(required)) {
    throw new Error(`entry text is missing "${required}"`);
  }
}
if (entry.length === 0 || entry.length > 1000) {
  throw new Error(`entry must be 1-1000 chars, got ${entry.length}`);
}
if (entry.trim() !== entry) {
  throw new Error("entry must not have leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });

const file = path.join(outDir, "entry.txt");
fs.writeFileSync(file, entry + "\n", { encoding: "utf8", mode: 0o644 });
fs.chmodSync(file, 0o644);

// Verify what landed on disk matches the selected recipe and gate.
const written = fs.readFileSync(file, "utf8");
const body = written.endsWith("\n") ? written.slice(0, -1) : written;
if (body !== entry) {
  throw new Error("entry.txt does not match the selected recipe");
}
if (body.length > 1000) {
  throw new Error(`entry.txt must be <=1000 chars, got ${body.length}`);
}

console.log(`entry.txt written: ${body.length} chars, batch 30.00 g`);
