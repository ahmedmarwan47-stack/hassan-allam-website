import Image from "@/components/ProgressiveImage";
import GrowReveal from "@/components/GrowReveal";
import ImageShowcase from "./ImageShowcase";
import GrowImagePair from "./GrowImagePair";

/** Splits a gallery into blocks of 3 (showcase), 2 (pair) and 1 (full
 *  width): 4 → 2 + 2, 5 → 3 + 2, so no photo is ever left out. */
function chunks(images: string[]): string[][] {
  const out: string[][] = [];
  let rest = images;
  while (rest.length) {
    const n = rest.length >= 3 && rest.length !== 4 ? 3 : Math.min(2, rest.length);
    out.push(rest.slice(0, n));
    rest = rest.slice(n);
  }
  return out;
}

/**
 * A run of photos (the live gallery's remaining photos, or a neighborhood
 * page's gallery block): three use the showcase, two a pair, one a
 * full-width photo.
 */
export default function MoreGallery({ id, images }: { id?: string; images: string[] }) {
  const blocks = chunks(images);
  return (
    <div id={id}>
      {blocks.map((b) =>
        b.length === 3 ? (
          <ImageShowcase key={b[0]} full={b[0]} half={b[1]} wide={b[2]} />
        ) : (
          <section key={b[0]} data-nav-theme="light" className="bg-brand-white px-6 py-16 md:px-16">
            {b.length === 2 ? (
              <GrowImagePair narrow={b[0]} wide={b[1]} />
            ) : (
              <GrowReveal axis="width" className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] md:aspect-[1312/820]">
                <Image src={b[0]} alt="" fill sizes="100vw" quality={90} className="object-cover" />
              </GrowReveal>
            )}
          </section>
        ),
      )}
    </div>
  );
}
