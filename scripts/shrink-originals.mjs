// Dry run (default) or apply ("--apply"): originals in public/images wider
// than 2400 px (or over 1.5 MB) re-saved at most 2400 px wide, same format.
import { readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
const apply = process.argv.includes("--apply");
async function* walk(d) { for (const e of await readdir(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) yield* walk(f); else if (/\.(jpe?g|png)$/i.test(e.name)) yield f; } }
let before = 0, after = 0, n = 0;
for await (const f of walk(path.resolve("public/images"))) {
  const size = (await stat(f)).size; const meta = await sharp(f).metadata();
  if (meta.width <= 2400 && size <= 1.5e6) continue;
  let img = sharp(f).rotate().resize({ width: Math.min(2400, meta.width), withoutEnlargement: true });
  img = /\.png$/i.test(f) ? img.png({ compressionLevel: 9, palette: meta.channels === 4 ? false : true }) : img.jpeg({ quality: 82, mozjpeg: true });
  const buf = await img.toBuffer();
  if (buf.length >= size) continue;
  before += size; after += buf.length; n++;
  if (apply) await writeFile(f, buf);
}
console.log(`${n} files: ${(before / 1048576).toFixed(0)} MB → ${(after / 1048576).toFixed(0)} MB${apply ? " (written)" : " (dry run)"}`);
