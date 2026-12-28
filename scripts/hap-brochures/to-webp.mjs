// Floor-plan pages from unit_images.py (public/plans/**/*.jpg) → WebP,
// then the JPEG is removed. Run: node scripts/hap-brochures/to-webp.mjs
import { readdir, unlink } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(full);
    else if (e.name.endsWith(".jpg")) yield full;
  }
}
let n = 0;
for await (const f of walk(path.resolve("public/plans"))) {
  await sharp(f).webp({ quality: 80 }).toFile(f.replace(/\.jpg$/, ".webp"));
  await unlink(f);
  n++;
}
console.log(`${n} floor plans → WebP`);
