/**
 * Creates web-ready transparent WebP versions of the decorative PNG assets.
 * - drops the near-transparent noise pixels (alpha < THRESHOLD) that otherwise show as speckles/halos
 * - resizes to the largest size the design needs (2x for retina)
 * Originals live in /assets-src and are never modified. Usage: node scripts/optimize-assets.mjs
 * Uses `sharp`, which ships with Next.js (not a direct dependency).
 */
import { createRequire } from "node:module";
import path from "node:path";

const sharp = createRequire(import.meta.url)("sharp");
const srcRoot = path.resolve(import.meta.dirname, "../assets-src"); // original PNGs (not deployed)
const root = path.resolve(import.meta.dirname, "../public/assets"); // generated WebPs
const THRESHOLD = 40;

const jobs = [
  { file: "hero/stone-pedestal-light.png", width: 1300 },
  { file: "hero/stone-pedestal-dark.png", width: 1300 },
  { file: "hero/lavender-shape.png", width: 1100 },
  // About: the light image fades to transparent (blocky) at its borders, so crop to the solid
  // centre and flatten onto the wall tone. The dark image is already near-opaque.
  {
    file: "about/workspace-light.png",
    width: 952,
    crop: { left: 338, top: 20, width: 952, height: 865 },
    flatten: "#ece3e6",
  },
  { file: "about/workspace-dark.png", width: 1400, flatten: "#2a2530" },
  { file: "contact/botanical.png", width: 900 },
];

for (const { file, width, crop, flatten } of jobs) {
  const input = path.join(srcRoot, file);
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 3; i < data.length; i += 4) if (data[i] < THRESHOLD) data[i] = 0;
  const out = path.join(root, file.replace(/\.png$/, ".webp"));
  let img = sharp(data, { raw: info });
  if (crop) img = img.extract(crop);
  if (flatten) img = img.flatten({ background: flatten });
  const result = await img
    .resize({ width })
    .webp({ quality: 82, alphaQuality: 100, effort: 6 })
    .toFile(out);
  console.log(path.relative(root, out), `${result.width}x${result.height}`, `${(result.size / 1024).toFixed(0)} KB`);
}
