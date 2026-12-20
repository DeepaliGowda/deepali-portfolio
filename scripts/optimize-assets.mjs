/**
 * Creates web-ready transparent WebP versions of the decorative PNG assets.
 * - drops the near-transparent noise pixels (alpha < THRESHOLD) that otherwise show as speckles/halos
 * - resizes to the largest size the design needs (2x for retina)
 * Originals are never modified. Usage: node scripts/optimize-assets.mjs
 * Uses `sharp`, which ships with Next.js (not a direct dependency).
 */
import { createRequire } from "node:module";
import path from "node:path";

const sharp = createRequire(import.meta.url)("sharp");
const root = path.resolve(import.meta.dirname, "../public/assets");
const THRESHOLD = 40;

const jobs = [
  { file: "hero/stone-pedestal-light.png", width: 1300 },
  { file: "hero/stone-pedestal-dark.png", width: 1300 },
  { file: "hero/lavender-shape.png", width: 1100 },
];

for (const { file, width } of jobs) {
  const input = path.join(root, file);
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 3; i < data.length; i += 4) if (data[i] < THRESHOLD) data[i] = 0;
  const out = input.replace(/\.png$/, ".webp");
  const result = await sharp(data, { raw: info })
    .resize({ width })
    .webp({ quality: 82, alphaQuality: 100, effort: 6 })
    .toFile(out);
  console.log(path.relative(root, out), `${result.width}x${result.height}`, `${(result.size / 1024).toFixed(0)} KB`);
}
